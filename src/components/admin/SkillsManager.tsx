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

export function SkillsManager() {
  const qc = useQueryClient();
  const { data = [] } = useQuery({ queryKey: ["skills"], queryFn: fetchSkills });
  const [isAdding, setIsAdding] = useState(false);

  return (
    <div className="space-y-4">
      <Header
        title="Skills"
        desc="Manage technical skills and proficiency."
        action={<AddBtn onClick={() => setIsAdding(true)} disabled={isAdding} />}
      />
      <div className="grid gap-3 md:grid-cols-2">
        {isAdding && (
          <SkillRow
            item={{ id: "new", name: "" }}
            onCancel={() => setIsAdding(false)}
            isNew={true}
          />
        )}
        {data.map((s) => (
          <SkillRow key={s.id} item={s} />
        ))}
        {data.length === 0 && !isAdding && <Empty label="No skills yet" />}
      </div>
    </div>
  );
}

function SkillRow({
  item,
  onCancel,
  isNew,
}: {
  item: Skill;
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
    if (!(f.name ?? "").trim()) return toast.error("Name required");
    setSaving(true);
    try {
      const payload = { name: f.name };
      console.log("Skills Payload:", payload);
      if (isNew) {
        const { error } = await supabase.from("skills" as never).insert(payload as never);
        if (error) {
          console.error("Supabase insert error:", error);
          throw error;
        }
        if (onCancel) onCancel();
      } else {
        const { error } = await supabase
          .from("skills" as never)
          .update(payload as never)
          .eq("id", item.id);
        if (error) {
          console.error("Supabase update error:", error);
          throw error;
        }
      }
      toast.success("Saved");
      qc.invalidateQueries({ queryKey: ["skills"] });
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
    if (!confirm("Delete skill?")) return;
    try {
      const { error } = await supabase
        .from("skills" as never)
        .delete()
        .eq("id", item.id);
      if (error) throw error;
      qc.invalidateQueries({ queryKey: ["skills"] });
    } catch {
      toast.error("Delete failed, please check your connection.");
    }
  };

  return (
    <div className="glass rounded-2xl p-4 flex items-center gap-3">
      <Input
        value={f.name ?? ""}
        onChange={(v) => setF({ ...f, name: v })}
        placeholder="Skill Name (e.g., React.js)"
      />
      <RowActions onSave={save} onDelete={remove} saving={saving} />
    </div>
  );
}