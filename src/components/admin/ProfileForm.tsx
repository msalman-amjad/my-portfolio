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
  decodeProfileCopy,
  defaultHomepageLabels,
  encodeProfileCopy,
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
import { format, parse } from "date-fns";
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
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

const profileSchema = z.object({
  full_name: z.string().trim().max(120).optional(),
  title: z.string().trim().max(120).optional(),
  bio: z.string().trim().max(2000).optional(),
  roles: z.string().max(500).optional(),
  email: z.string().email().max(255).or(z.literal("")).optional(),
  phone: z.string().max(40).optional(),
  whatsapp: z.string().max(120).optional(),
  github_url: z.string().url().max(500).or(z.literal("")).optional(),
  linkedin_url: z.string().url().max(500).or(z.literal("")).optional(),
  avatar_url: z.string().url().max(500).or(z.literal("")).optional(),
  languages: z.any().optional(),
});

export function ProfileForm() {
  const qc = useQueryClient();
  const { data } = useQuery({ queryKey: ["profile"], queryFn: fetchProfile });
  const [form, setForm] = useState<Partial<Profile> & { rolesText?: string }>({});
  const [saving, setSaving] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    if (data && !isInitialized) {
      let rolesText = "";
      if (typeof data.roles === "string") {
        rolesText = data.roles.replace(/[[\]"]/g, "");
      } else if (Array.isArray(data.roles)) {
        rolesText = data.roles.join(", ").replace(/[[\]"]/g, "");
      }

      setForm({
        id: data.id,
        full_name: data.full_name || "",
        title: data.title || "",
        bio: data.bio || "",
        hero_intro: data.hero_intro,
        cv_summary: data.cv_summary,
        homepage_labels: data.homepage_labels,
        rolesText: rolesText || "",
        email: data.email || "",
        phone: data.phone || "",
        whatsapp: data.whatsapp || "",
        github_url: data.github_url || "",
        linkedin_url: data.linkedin_url || "",
        avatar_url: data.avatar_url || "",
        languages: data.languages || [],
      });
      setIsInitialized(true);
    }
  }, [data, isInitialized]);

  if (!data)
    return <Loader2 className="mx-auto my-12 h-6 w-6 animate-spin text-muted-foreground" />;

  const save = async () => {
    setSaving(true);
    try {
      const rolesArray = (form.rolesText || "")
        .split(",")
        .map((r) => r.trim())
        .filter(Boolean);

      const payload = {
        full_name: form.full_name || "",
        title: form.title || "",
        bio: form.bio || "",
        roles: rolesArray,
        email: form.email || "",
        phone: form.phone || "",
        whatsapp: form.whatsapp || "",
        github_url: form.github_url || "",
        linkedin_url: form.linkedin_url || "",
        avatar_url: form.avatar_url || "",
        languages: form.languages || [],
      };

      const updatePayload = {
        full_name: form.full_name || "",
        title: form.title || "",
        bio: encodeProfileCopy(form),
        roles: rolesArray,
        email: form.email || null,
        phone: form.phone || null,
        whatsapp: form.whatsapp || null,
        github_url: form.github_url || null,
        linkedin_url: form.linkedin_url || null,
        avatar_url: form.avatar_url || null,
        languages: form.languages || [],
      };

      const { error } = await supabase
        .from("profile" as never)
        .update(updatePayload as never)
        .eq("id", data.id);

      if (error) throw error;

      // Force fresh fetch for true UI synchronization
      const { data: freshData, error: fetchError } = (await supabase
        .from("profile" as never)
        .select("*")
        .eq("id", data.id)
        .single()) as { data: any; error: any };

      if (!fetchError && freshData) {
        let rolesText = "";
        if (typeof freshData.roles === "string") {
          rolesText = freshData.roles.replace(/[[\]"]/g, "");
        } else if (Array.isArray(freshData.roles)) {
          rolesText = freshData.roles.join(", ").replace(/[[\]"]/g, "");
        }
        setForm({
          id: freshData.id,
          full_name: freshData.full_name || "",
          title: freshData.title || "",
          ...decodeProfileCopy(freshData.bio),
          rolesText: rolesText || "",
          email: freshData.email || "",
          phone: freshData.phone || "",
          whatsapp: freshData.whatsapp || "",
          github_url: freshData.github_url || "",
          linkedin_url: freshData.linkedin_url || "",
          avatar_url: freshData.avatar_url || "",
          languages: freshData.languages || [],
        });
      }

      toast.success("Profile updated");
      // Don't reset isInitialized — freshData already synced the form above
      qc.invalidateQueries({ queryKey: ["profile"] });
    } catch {
      toast.error("Update failed, please check your connection.");
    } finally {
      if (mounted.current) setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <Header title="Profile & Contact" desc="Update your headline, bio, and contact channels." />
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Full name">
          <Input
            value={form.full_name || ""}
            onChange={(v) => setForm((f) => ({ ...f, full_name: v }))}
          />
        </Field>
        <Field label="Headline / title">
          <Input value={form.title || ""} onChange={(v) => setForm((f) => ({ ...f, title: v }))} />
        </Field>
        <Field label="Homepage introduction" full>
          <Textarea value={form.hero_intro || ""} onChange={(v) => setForm((f) => ({ ...f, hero_intro: v.slice(0, 250) }))} />
        </Field>
        <Field label="CV summary" full>
          <Textarea value={form.cv_summary || ""} onChange={(v) => setForm((f) => ({ ...f, cv_summary: v.slice(0, 650) }))} />
        </Field>
        <details className="md:col-span-2 rounded-xl border border-border p-4">
          <summary className="cursor-pointer font-semibold">Homepage labels and buttons</summary>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {(Object.entries({
  "brand": "Navigation brand",
  "navHome": "Home navigation label",
  "navEducation": "Education navigation label",
  "navSkills": "Skills navigation label",
  "navExperience": "Experience navigation label",
  "navProjects": "Projects navigation label",
  "navContact": "Contact navigation label",
  "heroTagline": "Tagline above your name",
  "projectsButton": "Explore projects button",
  "cvButton": "View CV button",
  "aboutButton": "More about me label",
  "portraitHint": "Portrait interaction hint",
  "assistantButton": "Assistant button and title"
}) as [keyof typeof defaultHomepageLabels, string][]).map(([key, label]) => (
              <Field key={key} label={label}>
                <Input
                  value={form.homepage_labels?.[key] ?? defaultHomepageLabels[key]}
                  onChange={(value) => setForm((current) => ({
                    ...current,
                    homepage_labels: { ...current.homepage_labels, [key]: value.slice(0, 100) },
                  }))}
                />
              </Field>
            ))}
          </div>
        </details>
        <Field label="More about me" full>
          <Textarea value={form.bio || ""} onChange={(v) => setForm((f) => ({ ...f, bio: v }))} />
        </Field>
        <Field label="Typing roles (comma separated)" full>
          <Input
            value={form.rolesText || ""}
            onChange={(v) => setForm((f) => ({ ...f, rolesText: v }))}
          />
        </Field>
        <Field label="Email">
          <Input value={form.email || ""} onChange={(v) => setForm((f) => ({ ...f, email: v }))} />
        </Field>
        <Field label="Phone">
          <Input value={form.phone || ""} onChange={(v) => setForm((f) => ({ ...f, phone: v }))} />
        </Field>
        <Field label="WhatsApp number or link">
          <Input
            value={form.whatsapp || ""}
            onChange={(v) => setForm((f) => ({ ...f, whatsapp: v }))}
          />
        </Field>
        <Field label="Homepage portrait">
          <div className="flex flex-col gap-2">
            {!form.avatar_url ? (
              <ImageUpload onUpload={(urls) => { if (urls[0]) setForm((f) => ({ ...f, avatar_url: urls[0] })); }} />
            ) : (
              <div className="flex items-center gap-4 mt-1">
                <img
                  src={form.avatar_url}
                  alt="Homepage portrait preview"
                  className="portrait-preview h-28 w-24 rounded-lg object-cover border border-border"
                />
                <div className="flex flex-col gap-2">
                  <ImageUpload
                    onUpload={(urls) => setForm((f) => ({ ...f, avatar_url: urls[0] }))}
                  />
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, avatar_url: "" }))}
                    className="text-destructive hover:underline text-xs text-left px-2 py-1"
                  >
                    Remove
                  </button>
                </div>
              </div>
            )}
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Upload a replacement, then save your profile to update the hanging card. The card displays the photo in black and white.</p>
        </Field>
        <Field label="GitHub URL">
          <Input
            value={form.github_url || ""}
            onChange={(v) => setForm((f) => ({ ...f, github_url: v }))}
          />
        </Field>
        <Field label="LinkedIn URL">
          <Input
            value={form.linkedin_url || ""}
            onChange={(v) => setForm((f) => ({ ...f, linkedin_url: v }))}
          />
        </Field>
        <div className="md:col-span-2 space-y-2 mt-2 border-t border-border pt-4">
          <label className="block text-xs font-medium text-muted-foreground">Languages</label>
          <div className="grid gap-2">
            {(form.languages || []).map((lang, idx) => (
              <div key={idx} className="flex gap-2 items-center">
                <Input
                  value={lang.name}
                  onChange={(v) => {
                    const n = [...(form.languages || [])];
                    n[idx].name = v;
                    setForm((f) => ({ ...f, languages: n }));
                  }}
                  placeholder="Language (e.g. English)"
                />
                <Input
                  value={lang.proficiency}
                  onChange={(v) => {
                    const n = [...(form.languages || [])];
                    n[idx].proficiency = v;
                    setForm((f) => ({ ...f, languages: n }));
                  }}
                  placeholder="Proficiency (e.g. Native)"
                />
                <Input
                  value={String(lang.percentage)}
                  onChange={(v) => {
                    const n = [...(form.languages || [])];
                    n[idx].percentage = Number(v) || 0;
                    setForm((f) => ({ ...f, languages: n }));
                  }}
                  placeholder="% (0-100)"
                />
                <button
                  type="button"
                  onClick={() =>
                    setForm((f) => ({
                      ...f,
                      languages: (f.languages || []).filter((_, i) => i !== idx),
                    }))
                  }
                  className="text-destructive font-bold px-3 py-2 bg-background/60 border border-border hover:bg-destructive/10 rounded-xl"
                >
                  X
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={() =>
                setForm((f) => ({
                  ...f,
                  languages: [...(f.languages || []), { name: "", proficiency: "", percentage: 0 }],
                }))
              }
              className="text-sm text-primary font-medium w-max px-3 py-1.5 rounded-lg hover:bg-primary/10 border border-primary/20"
            >
              + Add Language
            </button>
          </div>
        </div>
      </div>
      <SaveBar onClick={save} loading={saving} />
    </div>
  );
}
