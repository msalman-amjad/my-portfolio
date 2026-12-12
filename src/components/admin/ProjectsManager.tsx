import React, { useState, useEffect, useRef } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import {
  Loader2,
  Plus,
  Trash2,
  Save,
  ExternalLink,
  Image,
  Star,
  GripVertical,
  CalendarIcon,
  Upload,
} from "lucide-react";
import { z } from "zod";
import {
  fetchProfile,
  fetchAcademics,
  fetchWorkExperience,
  fetchSkills,
  fetchCategories,
  fetchProjects,
} from "@/lib/portfolio";
import type { Profile, Academic, WorkExperience, Skill, Category, Project } from "@/lib/portfolio";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { format, parseISO } from "date-fns";
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors, type DragEndEvent } from "@dnd-kit/core";
import { SortableContext, useSortable, arrayMove, rectSortingStrategy } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  Header,
  Field,
  SaveBar,
  RowActions,
  AddBtn,
  Empty,
  MonthYearPicker,
  Input,
  Textarea,
} from "./Shared";
import { ImageUpload } from "./ImageUpload";

const getTechArray = (tech: any): string[] => {
  if (!tech) return [];
  if (Array.isArray(tech)) return tech.map((s) => String(s).trim()).filter(Boolean);
  if (typeof tech === "string") {
    const trimmed = tech.trim();
    if (trimmed.startsWith("[") && trimmed.endsWith("]")) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) return parsed.map((s) => String(s).trim()).filter(Boolean);
      } catch {
        // fall through to comma-split
      }
    }
    return trimmed
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
};

/** Ensures a URL has an http/https scheme so it routes externally. */
const formatExternalUrl = (url: string | null | undefined): string => {
  if (!url) return "";
  const trimmed = url.trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) return trimmed;
  return `https://${trimmed}`;
};

export function ProjectsManager() {
  const qc = useQueryClient();
  const { data = [] } = useQuery({ queryKey: ["projects"], queryFn: fetchProjects });
  const [editing, setEditing] = useState<Project | null>(null);

  const add = () => {
    setEditing({
      id: "new",
      title: "",
      description: "",
      sort_order: data.length + 1,
      project_images: [],
      technologies: [],
      images: [],
      cover_image: null,
      live_url: null,
      github_url: null,
      video_url: null,
      linkedin_video_url: null,
      category_id: null,
      is_featured_cv: false,
      cv_description: null,
      project_date: null,
    } as Project);
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this project?")) return;
    try {
      const { error } = await supabase
        .from("projects" as never)
        .delete()
        .eq("id", id);
      if (error) throw error;
      qc.invalidateQueries({ queryKey: ["projects"] });
    } catch {
      toast.error("Delete failed, please check your connection.");
    }
  };

  return (
    <div className="space-y-4">
      <Header
        title="Projects"
        desc="Full CRUD: create, edit, and remove showcase projects."
        action={<AddBtn onClick={add} />}
      />
      <div className="overflow-hidden rounded-2xl border border-border/50">
        <table className="w-full text-sm">
          <thead className="bg-secondary/50 text-left text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3 hidden md:table-cell">Date</th>
              <th className="px-4 py-3 hidden md:table-cell">Tech</th>
              <th className="px-4 py-3 hidden md:table-cell">Live</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((p) => (
              <tr key={p.id} className="border-t border-border/50">
                <td className="px-4 py-3 font-medium">
                  {p.title ?? ""}
                  {p.project_date && (
                    <span className="block text-xs font-normal text-muted-foreground md:hidden">
                      {format(parseISO(p.project_date), "MMM d, yyyy")}
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">
                  {p.project_date ? format(parseISO(p.project_date), "MMM d, yyyy") : "—"}
                </td>
                <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">
                  {getTechArray(p.technologies).slice(0, 3).join(", ")}
                </td>
                <td className="px-4 py-3 hidden md:table-cell">
                  {p.live_url && (
                    <a
                      href={formatExternalUrl(p.live_url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-primary"
                    >
                      <ExternalLink className="h-3 w-3" /> Open
                    </a>
                  )}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => setEditing(p)}
                    className="rounded-lg px-3 py-1 text-xs font-semibold hover:bg-secondary"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => remove(p.id)}
                    className="rounded-lg px-3 py-1 text-xs font-semibold text-destructive hover:bg-destructive/10"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan={5} className="p-8 text-center text-sm text-muted-foreground">
                  No projects yet
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {editing && <ProjectEditor project={editing} onClose={() => setEditing(null)} />}
    </div>
  );
}

/* ── Sortable image thumbnail for the drag-and-drop project images grid ── */
function SortableImageThumb({ url, onRemove }: { url: string; onRemove: () => void }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: url,
  });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    zIndex: isDragging ? 50 : "auto",
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="group relative aspect-video rounded-lg overflow-hidden border border-border"
    >
      <img src={url} className="w-full h-full object-cover" />

      {/* Drag handle — top-left grip */}
      <button
        type="button"
        {...attributes}
        {...listeners}
        className="absolute top-1 left-1 rounded bg-black/60 p-1 text-white opacity-0 transition-opacity group-hover:opacity-100 cursor-grab active:cursor-grabbing"
        aria-label="Drag to reorder"
      >
        <GripVertical className="h-3 w-3" />
      </button>

      {/* Delete button — top-right */}
      <button
        type="button"
        onClick={onRemove}
        className="absolute top-1 right-1 rounded bg-black/60 p-1 text-white opacity-0 transition-opacity group-hover:opacity-100"
        aria-label="Remove image"
      >
        <Trash2 className="h-3 w-3" />
      </button>
    </div>
  );
}

function ProjectEditor({ project, onClose }: { project: Project; onClose: () => void }) {
  const qc = useQueryClient();
  const [f, setF] = useState<
    Project & { techText: string; projectImages: string[]; imagesText: string }
  >({
    ...project,
    techText: getTechArray(project.technologies).join(", "),
    projectImages: project.project_images ?? [],
    imagesText: (project.images ?? []).join("\n"),
  });
  const [saving, setSaving] = useState(false);
  const mounted = useRef(true);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));
  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  });

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const save = async () => {
    if (!f.title.trim()) return toast.error("Title is required");

    setSaving(true);
    const technologies = f.techText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const legacyImages = f.imagesText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    try {
      const payload = {
        title: f.title,
        description: f.description || null,
        cover_image: f.cover_image || (f.projectImages[0] ?? null),
        images: legacyImages,
        project_images: f.projectImages,
        technologies,
        live_url: f.live_url || null,
        github_url: f.github_url || null,
        video_url: f.video_url || null,
        linkedin_video_url: f.linkedin_video_url || null,
        sort_order: f.sort_order,
        category_id: f.category_id || null,
        is_featured_cv: f.is_featured_cv || false,
        cv_description: f.cv_description || null,
        project_date: f.project_date || null,
      };
      console.log("Project Payload:", payload);

      if (project.id === "new") {
        const { error } = await supabase.from("projects" as never).insert(payload as never);
        if (error) {
          console.error("Supabase insert error:", error);
          throw error;
        }
      } else {
        const { error } = await supabase
          .from("projects" as never)
          .update(payload as never)
          .eq("id", project.id);
        if (error) {
          console.error("Supabase update error:", error);
          throw error;
        }
      }

      toast.success("Project saved");
      qc.invalidateQueries({ queryKey: ["projects"] });
      onClose();
    } catch {
      toast.error("Update failed, please check your connection.");
    } finally {
      if (mounted.current) setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-[10vh] bg-background/70 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      {/* ── Main wrapper: flex-col, hard 85vh cap, NO overflow here ── */}
      <div
        className="glass-strong w-full max-w-3xl rounded-3xl shadow-2xl flex flex-col max-h-[85vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ① Static Header — always visible, never scrolls */}
        <div className="px-6 pt-6 pb-4 border-b border-border/30 flex items-center justify-between shrink-0">
          <div>
            <h2 className="text-lg font-bold">
              {project.id === "new" ? "Add Project" : "Edit Project"}
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Only title is required. All other fields are optional.
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-xl px-3 py-1.5 text-sm font-semibold hover:bg-secondary transition-colors"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {/* ② Scrollable Body — all form fields including Title */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          <Field label="Title *">
            <Input
              value={f.title}
              onChange={(v) => setF({ ...f, title: v })}
              placeholder="Project title"
            />
          </Field>

          <Field label="Project Date (optional)">
            <MonthYearPicker
              fullDate
              value={f.project_date ?? ""}
              onChange={(v) => setF({ ...f, project_date: v || null })}
              placeholder="Select Date"
            />
          </Field>

          <Field label="Category (optional)">
            <select
              value={f.category_id || ""}
              onChange={(e) => setF({ ...f, category_id: e.target.value })}
              className="w-full rounded-xl border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="">Select a category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Cover Image (optional)" full>
            <div className="flex flex-col gap-2">
              <ImageUpload
                onUpload={(urls) => setF((prev) => ({ ...prev, cover_image: urls[0] }))}
              />
              {f.cover_image && (
                <div className="flex items-center gap-2 mt-1 rounded-xl border border-border p-2">
                  <img src={f.cover_image} alt="Cover" className="h-10 w-10 rounded object-cover" />
                  <button
                    type="button"
                    onClick={() => setF((prev) => ({ ...prev, cover_image: "" }))}
                    className="text-destructive hover:underline text-xs p-1 ml-auto"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>
          </Field>

          <Field label="Full description (optional)" full>
            <Textarea
              value={f.description ?? ""}
              onChange={(v) => setF({ ...f, description: v })}
              rows={5}
              placeholder="Detailed project description"
            />
          </Field>

          {/* CV-specific fields */}
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-3 space-y-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setF({ ...f, is_featured_cv: !f.is_featured_cv })}
                className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-semibold border transition-colors ${
                  f.is_featured_cv
                    ? "bg-amber-400/20 border-amber-400/50 text-amber-500"
                    : "bg-background/60 border-border text-muted-foreground hover:border-amber-400/50 hover:text-amber-500"
                }`}
                aria-pressed={f.is_featured_cv}
                id={`feat-cv-proj-${project.id}`}
              >
                <Star
                  className={`h-3.5 w-3.5 ${f.is_featured_cv ? "fill-amber-400 text-amber-400" : ""}`}
                />
                Feature in CV
              </button>
              <span className="text-[11px] text-muted-foreground">
                Mark this project to appear on your generated CV
              </span>
            </div>
            <Field label="Short CV Description (optional)" full>
              <Textarea
                value={f.cv_description ?? ""}
                onChange={(v) => setF({ ...f, cv_description: v })}
                rows={2}
                placeholder="One or two sentences for your CV — keep it tight and impact-focused"
              />
            </Field>
          </div>

          <Field label="Technologies (comma separated, optional)" full>
            <Input
              value={f.techText}
              onChange={(v) => setF({ ...f, techText: v })}
              placeholder="React, TypeScript, Supabase…"
            />
          </Field>

          {/* Project Images — optional, drag-to-reorder */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium text-muted-foreground">
                Project Images{" "}
                <span className="text-muted-foreground/60">(Optional — drag to reorder)</span>
              </span>
              {f.projectImages.length > 0 && (
                <span className="rounded-full bg-primary/10 text-primary px-2 py-0.5 text-[11px] font-semibold">
                  {f.projectImages.length} uploaded
                </span>
              )}
            </div>
            <ImageUpload
              multiple
              onUpload={(urls) =>
                setF((prev) => ({ ...prev, projectImages: [...prev.projectImages, ...urls] }))
              }
            />
            {f.projectImages.length > 0 && (
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={(event: DragEndEvent) => {
                  const { active, over } = event;
                  if (over && active.id !== over.id) {
                    setF((prev) => {
                      const oldIndex = prev.projectImages.indexOf(active.id as string);
                      const newIndex = prev.projectImages.indexOf(over.id as string);
                      return {
                        ...prev,
                        projectImages: arrayMove(prev.projectImages, oldIndex, newIndex),
                      };
                    });
                  }
                }}
              >
                <SortableContext items={f.projectImages} strategy={rectSortingStrategy}>
                  <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                    {f.projectImages.map((url) => (
                      <SortableImageThumb
                        key={url}
                        url={url}
                        onRemove={() =>
                          setF((prev) => ({
                            ...prev,
                            projectImages: prev.projectImages.filter((u) => u !== url),
                          }))
                        }
                      />
                    ))}
                  </div>
                </SortableContext>
              </DndContext>
            )}
          </div>

          <Field label="Live URL (optional)">
            <Input
              value={f.live_url ?? ""}
              onChange={(v) => setF({ ...f, live_url: v })}
              placeholder="https://yourproject.com"
            />
          </Field>
          <Field label="GitHub URL (optional)">
            <Input
              value={f.github_url ?? ""}
              onChange={(v) => setF({ ...f, github_url: v })}
              placeholder="https://github.com/you/repo"
            />
          </Field>
          <Field label="LinkedIn Walkthrough Video URL (optional)">
            <Input
              value={f.linkedin_video_url ?? ""}
              onChange={(v) => setF({ ...f, linkedin_video_url: v })}
              placeholder="https://www.linkedin.com/posts/..."
            />
          </Field>
        </div>

        {/* ③ Static Footer — always visible, never scrolls */}
        <div className="border-t border-border/30 p-6 mt-auto flex justify-end gap-2 shrink-0 bg-background/60">
          <button
            onClick={onClose}
            className="rounded-xl px-4 py-2 text-sm font-semibold hover:bg-secondary transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={save}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:scale-[1.02] transition-transform disabled:opacity-60"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}{" "}
            Save Project
          </button>
        </div>
      </div>
    </div>
  );
}
