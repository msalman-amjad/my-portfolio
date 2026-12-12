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
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format, parse, parseISO } from "date-fns";

export function Header({
  title,
  desc,
  action,
}: {
  title: string;
  desc: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <h2 className="text-xl font-bold">{title}</h2>
        {desc && <p className="text-sm text-muted-foreground">{desc}</p>}
      </div>
      {action}
    </div>
  );
}
export function Field({
  label,
  children,
  full,
}: {
  label: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <label
      className={`block text-xs font-medium text-muted-foreground ${full ? "md:col-span-2" : ""}`}
    >
      {label}
      <div className="mt-1">{children}</div>
    </label>
  );
}
export function Input({
  value,
  onChange,
  placeholder,
  className = "",
  type = "text",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  className?: string;
  type?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`w-full rounded-xl border border-border bg-background/60 px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 ${className}`}
    />
  );
}
export function MonthYearPicker({
  value,
  onChange,
  placeholder,
  disabled,
  fullDate = false,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  disabled?: boolean;
  fullDate?: boolean;
}) {
  // value is expected as "MMMM yyyy" e.g., "April 2019" or standard "yyyy-MM" fallback.
  // We'll try to parse it. If empty, date is undefined.
  let date: Date | undefined;
  if (value) {
    // Try parsing "MMMM yyyy"
    date = fullDate ? parseISO(value) : parse(value, "MMMM yyyy", new Date());
    if (isNaN(date.getTime())) {
      // fallback to native yyyy-MM
      const [y, m] = value.split("-");
      if (y && m) {
        date = new Date(parseInt(y), parseInt(m) - 1, 1);
      } else {
        date = undefined;
      }
    }
  }

  const [isOpen, setIsOpen] = useState(false);

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <button
          disabled={disabled}
          className={`w-full rounded-xl border border-border bg-background/60 px-3 py-2 text-sm text-left flex items-center justify-between outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 ${
            !date ? "text-muted-foreground" : ""
          } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          {date ? format(date, fullDate ? "MMMM d, yyyy" : "MMMM yyyy") : placeholder || "Select Date"}
          <CalendarIcon className="h-4 w-4 opacity-50" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0 z-[200]" align="start">
        <Calendar
          mode="single"
          selected={date}
          onSelect={(d) => {
            if (d) {
              onChange(format(d, fullDate ? "yyyy-MM-dd" : "MMMM yyyy"));
              setIsOpen(false);
            }
          }}
          initialFocus
          captionLayout="dropdown"
          fromYear={1990}
          toYear={2035}
        />
      </PopoverContent>
    </Popover>
  );
}

export function Textarea({
  value,
  onChange,
  placeholder,
  rows = 3,
  className = "",
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  rows?: number;
  className?: string;
}) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className={`w-full rounded-xl border border-border bg-background/60 px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 ${className}`}
    />
  );
}
export function SaveBar({ onClick, loading }: { onClick: () => void; loading: boolean }) {
  return (
    <div className="flex justify-end">
      <button
        onClick={onClick}
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow hover:scale-[1.02] transition-transform disabled:opacity-60"
      >
        {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save
        changes
      </button>
    </div>
  );
}
export function AddBtn({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className="flex items-center gap-1 rounded-xl bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105 active:scale-100 disabled:opacity-50 disabled:hover:scale-100"
    >
      <Plus className="h-3.5 w-3.5" /> Add
    </button>
  );
}
export function RowActions({
  onSave,
  onDelete,
  saving,
}: {
  onSave: () => void;
  onDelete: () => void;
  saving: boolean;
}) {
  return (
    <div className="mt-3 flex justify-end gap-2">
      <button
        onClick={onDelete}
        className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-destructive hover:bg-destructive/10"
      >
        <Trash2 className="h-3.5 w-3.5" /> Delete
      </button>
      <button
        onClick={onSave}
        disabled={saving}
        className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:scale-[1.04] transition-transform"
      >
        {saving ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <Save className="h-3.5 w-3.5" />
        )}{" "}
        Save
      </button>
    </div>
  );
}
export function Empty({ label }: { label: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
      {label}
    </div>
  );
}
