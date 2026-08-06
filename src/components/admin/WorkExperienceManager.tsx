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

export function WorkExperienceManager() {
  const qc = useQueryClient();
  const { data = [] } = useQuery({ queryKey: ["work"], queryFn: fetchWorkExperience });
  const [isAdding, setIsAdding] = useState(false);

  return (
    <div className="space-y-4">
      <Header
        title="Work Experience"
        desc="Manage your professional experience."
        action={<AddBtn onClick={() => setIsAdding(true)} disabled={isAdding} />}
      />
      <div className="space-y-3">
        {isAdding && (
          <WorkExperienceRow
            item={{
              id: "new",
              job_title: "",
              company: "",
              start_date: "",
              end_date: "",
              is_ongoing: false,
              description: "",
              sort_order: data.length + 1,
              is_featured_cv: false,
              cv_description: "",
            }}
            onCancel={() => setIsAdding(false)}
            isNew={true}
          />
        )}
        {data.map((a) => (
          <WorkExperienceRow key={a.id} item={a} />
        ))}
        {data.length === 0 && !isAdding && <Empty label="No entries yet" />}
      </div>
    </div>
  );
}

function WorkExperienceRow({
  item,
  onCancel,
  isNew,
}: {
  item: WorkExperience;
  onCancel?: () => void;
  isNew?: boolean;
}) {
  const qc = useQueryClient();
  const [f, setF] = useState(item);
  const [saving, setSaving] = useState(false);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const save = async () => {
    if (!(f.job_title || "").trim() || !(f.company || "").trim() || !(f.start_date || "").trim()) {
      return toast.error("Job title, company, and start date are required");
    }
    setSaving(true);
    try {
      const payload = {
        job_title: f.job_title,
        company: f.company,
        start_date: f.start_date,
        end_date: f.end_date,
        is_ongoing: f.is_ongoing || false,
        description: f.description || null,
        is_featured_cv: f.is_featured_cv || false,
        cv_description: f.cv_description || null,
      };
      console.log("WorkExperience Payload:", payload);
      if (isNew) {
        const { error } = await supabase.from("work_experience" as never).insert(payload as never);
        if (error) throw error;
        if (onCancel) onCancel();
      } else {
        const { error } = await supabase
          .from("work_experience" as never)
          .update(payload as never)
          .eq("id", item.id);
        if (error) throw error;
      }
      toast.success("Saved");
      qc.invalidateQueries({ queryKey: ["work"] });
    } catch {
      toast.error("Failed to save, please check your connection.");
    } finally {
      if (mounted.current) setSaving(false);
    }
  };

  const remove = async () => {
    if (isNew) {
      if (onCancel) onCancel();
      return;
    }
    if (!confirm("Delete entry?")) return;
    try {
      const { error } = await supabase
        .from("work_experience" as never)
        .delete()
        .eq("id", item.id);
      if (error) throw error;
      qc.invalidateQueries({ queryKey: ["work"] });
    } catch {
      toast.error("Delete failed, please check your connection.");
    }
  };

  return (
    <div className="glass rounded-2xl p-4">
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        <Input
          value={f.job_title || ""}
          onChange={(v) => setF({ ...f, job_title: v })}
          placeholder="Job Title"
        />
        <Input
          value={f.company || ""}
          onChange={(v) => setF({ ...f, company: v })}
          placeholder="Company"
        />
        <div className="flex flex-col gap-2">
          <MonthYearPicker
            value={f.start_date || ""}
            onChange={(v) => setF({ ...f, start_date: v })}
            placeholder="Select Start Date"
          />
        </div>
        <div className="flex flex-col gap-2">
          <MonthYearPicker
            value={f.end_date || ""}
            onChange={(v) => setF({ ...f, end_date: v })}
            placeholder={f.is_ongoing ? "Expected End Date" : "Select End Date"}
          />
          <div className="flex items-center space-x-2 mt-1">
            <Checkbox
              id={`ongoing-work-${item.id}`}
              checked={f.is_ongoing || false}
              onCheckedChange={(c: boolean | "indeterminate") => setF({ ...f, is_ongoing: !!c })}
            />
            <label
              htmlFor={`ongoing-work-${item.id}`}
              className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Ongoing / Currently Working
            </label>
          </div>
        </div>
      </div>
      <Textarea
        value={f.description ?? ""}
        onChange={(v) => setF({ ...f, description: v })}
        placeholder="Description"
        className="mt-3"
      />
      {/* CV fields */}
      <div className="mt-3 rounded-xl border border-primary/20 bg-primary/5 p-3 space-y-3">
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
            id={`feat-cv-work-${item.id}`}
          >
            <Star
              className={`h-3.5 w-3.5 ${f.is_featured_cv ? "fill-amber-400 text-amber-400" : ""}`}
            />
            Feature in CV
          </button>
          <span className="text-[11px] text-muted-foreground">
            Mark this entry to appear on your generated CV
          </span>
        </div>
        <Textarea
          value={f.cv_description ?? ""}
          onChange={(v) => setF({ ...f, cv_description: v })}
          placeholder="Short CV Description (concise bullet-point style summary for your CV)"
          rows={2}
        />
      </div>
      <RowActions onSave={save} onDelete={remove} saving={saving} />
    </div>
  );
}
