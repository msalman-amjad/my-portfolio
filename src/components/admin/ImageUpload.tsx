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

export function ImageUpload({
  onUpload,
  multiple = false,
}: {
  onUpload: (urls: string[]) => void;
  multiple?: boolean;
}) {
  const [uploading, setUploading] = useState(false);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      const files = e.target.files;
      if (!files || files.length === 0) return;
      setUploading(true);

      const newUrls: string[] = [];
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const fileExt = file.name.split(".").pop();
        const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
        const filePath = `${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from("portfolio-media")
          .upload(filePath, file);
        if (uploadError) throw uploadError;

        const { data } = supabase.storage.from("portfolio-media").getPublicUrl(filePath);
        newUrls.push(data.publicUrl);
      }

      onUpload(newUrls);
    } catch (error: any) {
      toast.error(error.message || "Error uploading image");
    } finally {
      if (mounted.current) setUploading(false);
      e.target.value = "";
    }
  };

  return (
    <label className="flex w-fit cursor-pointer items-center gap-2 rounded-xl border border-dashed border-border px-4 py-2 hover:bg-secondary transition-colors">
      {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
      <span className="text-sm font-medium">
        {uploading ? "Uploading..." : multiple ? "Upload Images" : "Upload Image"}
      </span>
      <input
        type="file"
        accept="image/*"
        multiple={multiple}
        className="hidden"
        onChange={handleUpload}
        disabled={uploading}
      />
    </label>
  );
}