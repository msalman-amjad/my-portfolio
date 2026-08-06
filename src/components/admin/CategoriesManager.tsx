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

export function CategoriesManager() {
  const qc = useQueryClient();
  const { data = [] } = useQuery({ queryKey: ["categories"], queryFn: fetchCategories });
  const [isAdding, setIsAdding] = useState(false);

  return (
    <div className="space-y-4">
      <Header
        title="Categories"
        desc="Manage project categories."
        action={<AddBtn onClick={() => setIsAdding(true)} disabled={isAdding} />}
      />
      <div className="grid gap-3 md:grid-cols-2">
        {isAdding && (
          <CategoryRow
            item={{ id: "new", name: "" }}
            onCancel={() => setIsAdding(false)}
            isNew={true}
          />
        )}
        {data.map((s) => (
          <CategoryRow key={s.id} item={s} />
        ))}
        {data.length === 0 && !isAdding && <Empty label="No categories yet" />}
      </div>
    </div>
  );
}

function CategoryRow({
  item,
  onCancel,
  isNew,
}: {
  item: Category;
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
      if (isNew) {
        const { error } = await supabase.from("categories" as never).insert(payload as never);
        if (error) throw error;
        if (onCancel) onCancel();
      } else {
        const { error } = await supabase
          .from("categories" as never)
          .update(payload as never)
          .eq("id", item.id);
        if (error) throw error;
      }
      toast.success("Saved");
      qc.invalidateQueries({ queryKey: ["categories"] });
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
    if (!confirm("Delete category?")) return;
    try {
      const { error } = await supabase.from("categories" as never).delete().eq("id", item.id);
      if (error) throw error;
      qc.invalidateQueries({ queryKey: ["categories"] });
    } catch {
      toast.error("Delete failed, please check your connection.");
    }
  };

  return (
    <div className="glass rounded-xl p-3 flex items-center justify-between">
      <Input
        value={f.name || ""}
        onChange={(v) => setF({ ...f, name: v })}
        placeholder="Category name"
        className="max-w-[200px]"
      />
      <RowActions onSave={save} onDelete={remove} saving={saving} />
    </div>
  );
}