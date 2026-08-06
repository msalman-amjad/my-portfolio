import React, { useState, useEffect, useRef } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { Loader2, Plus, Trash2, Save, ExternalLink, Image, Star, GripVertical, CalendarIcon, Upload } from 'lucide-react';
import { z } from 'zod';
import { fetchProfile, fetchAcademics, fetchWorkExperience, fetchSkills, fetchCategories, fetchProjects } from '@/lib/portfolio';
import type { Profile, Academic, WorkExperience, Skill, Category, Project } from '@/lib/portfolio';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { format, parse } from 'date-fns';
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, useSortable, arrayMove, rectSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Header, Field, SaveBar, RowActions, AddBtn, Empty, MonthYearPicker } from './Shared';
import { ImageUpload } from './ImageUpload';

export function AcademicsManager() {
  const qc = useQueryClient();
  const { data = [] } = useQuery({ queryKey: ["academics"], queryFn: fetchAcademics });
  const [isAdding, setIsAdding] = useState(false);

  return (
    <div className="space-y-4">
      <Header
        title="Education"
        desc="Manage your academic timeline."
        action={<AddBtn onClick={() => setIsAdding(true)} disabled={isAdding} />}
      />
      <div className="space-y-3">
        {isAdding && (
          <AcademicRow
            item={{
              id: "new",
              degree: "",
              institution: "",
              start_date: "",
              end_date: "",
              cgpa: "",
              achievements: "",
              sort_order: data.length + 1,
            }}
            onCancel={() => setIsAdding(false)}
            isNew={true}
          />
        )}
        {data.map((a) => (
          <AcademicRow key={a.id} item={a} />
        ))}
        {data.length === 0 && !isAdding && <Empty label="No entries yet" />}
      </div>
    </div>
  );
}

function AcademicRow({
  item,
  onCancel,
  isNew,
}: {
  item: Academic;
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
    if (
      !(f.degree || "").trim() ||
      !(f.institution || "").trim() ||
      !(f.start_date || "").trim() ||
      !(f.end_date || "").trim()
    ) {
      return toast.error("Degree, institution, start date and end date are required");
    }
    setSaving(true);
    try {
      const payload = {
        degree: f.degree,
        institution: f.institution,
        start_date: f.start_date,
        end_date: f.end_date,
        is_ongoing: f.is_ongoing || false,
        score_type: f.score_type || "CGPA",
        cgpa: f.cgpa || null,
        achievements: f.achievements,
      };
      console.log("Academics Payload:", payload);
      if (isNew) {
        const { error } = await supabase.from("academics" as never).insert(payload as never);
        if (error) {
          console.error("Supabase insert error:", error);
          throw error;
        }
        if (onCancel) onCancel();
      } else {
        const { error } = await supabase
          .from("academics" as never)
          .update(payload as never)
          .eq("id", item.id);
        if (error) {
          console.error("Supabase update error:", error);
          throw error;
        }
      }
      toast.success("Saved");
      qc.invalidateQueries({ queryKey: ["academics"] });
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
        .from("academics" as never)
        .delete()
        .eq("id", item.id);
      if (error) throw error;
      qc.invalidateQueries({ queryKey: ["academics"] });
    } catch {
      toast.error("Delete failed, please check your connection.");
    }
  };

  return (
    <div className="glass rounded-2xl p-4">
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
        <Input
          value={f.degree || ""}
          onChange={(v) => setF({ ...f, degree: v })}
          placeholder="Degree"
        />
        <Input
          value={f.institution || ""}
          onChange={(v) => setF({ ...f, institution: v })}
          placeholder="Institution"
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
              id={`ongoing-${item.id}`}
              checked={f.is_ongoing || false}
              onCheckedChange={(c: boolean | "indeterminate") => setF({ ...f, is_ongoing: !!c })}
            />
            <label
              htmlFor={`ongoing-${item.id}`}
              className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              Ongoing / Currently Enrolled
            </label>
          </div>
        </div>
      </div>
      <div className="mt-3 flex flex-col md:flex-row gap-4 md:items-center">
        <RadioGroup
          value={f.score_type || "CGPA"}
          onValueChange={(v: "CGPA" | "Grade") => setF({ ...f, score_type: v })}
          className="flex space-x-4"
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="CGPA" id={`cgpa-${item.id}`} />
            <Label htmlFor={`cgpa-${item.id}`}>CGPA</Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="Grade" id={`grade-${item.id}`} />
            <Label htmlFor={`grade-${item.id}`}>Grade</Label>
          </div>
        </RadioGroup>
        <Input
          value={f.cgpa || ""}
          onChange={(v) => setF({ ...f, cgpa: v })}
          placeholder={f.score_type === "Grade" ? "e.g., A+" : "e.g., 3.8"}
          className="max-w-[200px]"
        />
      </div>
      <Textarea
        value={f.achievements ?? ""}
        onChange={(v) => setF({ ...f, achievements: v })}
        placeholder="Achievements (optional)"
        className="mt-3"
      />
      <RowActions onSave={save} onDelete={remove} saving={saving} />
    </div>
  );
}