import { i as __toESM } from "../_runtime.mjs";
import { t as supabase } from "./client-B6nwnfqj.mjs";
import {
  a as fetchSkills,
  i as fetchProjects,
  n as fetchCategories,
  o as fetchWorkExperience,
  r as fetchProfile,
  t as fetchAcademics,
} from "./portfolio-ABQhnGCR.mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as cn } from "./utils-C_uf36nf.mjs";
import { i as require_react } from "../_libs/dnd-kit__accessibility+react.mjs";
import { g as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { i as Slot, s as require_jsx_runtime } from "../_libs/@radix-ui/react-arrow+[...].mjs";
import {
  d as CSS,
  i as closestCenter,
  l as useSensor,
  r as PointerSensor,
  t as DndContext,
  u as useSensors,
} from "../_libs/@dnd-kit/core+[...].mjs";
import { i as useQueryClient, n as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import {
  A as ExternalLink,
  C as KeyRound,
  E as GraduationCap,
  F as Check,
  I as Calendar$1,
  L as Briefcase,
  M as ChevronRight,
  N as ChevronLeft,
  O as FolderKanban,
  P as ChevronDown,
  R as ArrowLeft,
  S as LayoutDashboard,
  T as GripVertical,
  a as Tags,
  b as LoaderCircle,
  c as Sparkles,
  f as Plus,
  i as Trash2,
  j as Circle,
  n as User,
  r as Upload,
  s as Star,
  u as Save,
  v as LogOut,
} from "../_libs/lucide-react.mjs";
import { i as stringType, n as literalType, r as objectType, t as anyType } from "../_libs/zod.mjs";
import {
  n as CheckboxIndicator,
  t as Checkbox$1,
} from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import {
  i as Trigger,
  n as Portal,
  r as Root2,
  t as Content2,
} from "../_libs/@radix-ui/react-popover+[...].mjs";
import { a as parse, u as format } from "../_libs/date-fns.mjs";
import { n as getDefaultClassNames, t as DayPicker } from "../_libs/react-day-picker.mjs";
import { t as Root } from "../_libs/radix-ui__react-label.mjs";
import {
  n as RadioGroupIndicator,
  r as RadioGroupItem$1,
  t as RadioGroup$1,
} from "../_libs/@radix-ui/react-radio-group+[...].mjs";
import {
  i as useSortable,
  n as arrayMove,
  r as rectSortingStrategy,
  t as SortableContext,
} from "../_libs/dnd-kit__sortable.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-0lU67t6m.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Popover = Root2;
var PopoverTrigger = Trigger;
var PopoverContent = import_react.forwardRef(
  ({ className, align = "center", sideOffset = 4, ...props }, ref) =>
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal, {
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
        ref,
        align,
        sideOffset,
        className: cn(
          "z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-popover-content-transform-origin)",
          className,
        ),
        ...props,
      }),
    }),
);
PopoverContent.displayName = Content2.displayName;
var buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline:
          "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);
var Button = import_react.forwardRef(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
      className: cn(
        buttonVariants({
          variant,
          size,
          className,
        }),
      ),
      ref,
      ...props,
    });
  },
);
Button.displayName = "Button";
function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  formatters,
  components,
  ...props
}) {
  const defaultClassNames = getDefaultClassNames();
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DayPicker, {
    showOutsideDays,
    className: cn(
      "bg-background group/calendar p-3 [--cell-size:2rem] [[data-slot=card-content]_&]:bg-transparent [[data-slot=popover-content]_&]:bg-transparent",
      String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
      String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
      className,
    ),
    captionLayout,
    formatters: {
      formatMonthDropdown: (date) => date.toLocaleString("default", { month: "short" }),
      ...formatters,
    },
    classNames: {
      root: cn("w-fit", defaultClassNames.root),
      months: cn("relative flex flex-col gap-4 md:flex-row", defaultClassNames.months),
      month: cn("flex w-full flex-col gap-4", defaultClassNames.month),
      nav: cn(
        "absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1",
        defaultClassNames.nav,
      ),
      button_previous: cn(
        buttonVariants({ variant: buttonVariant }),
        "h-(--cell-size) w-(--cell-size) select-none p-0 aria-disabled:opacity-50",
        defaultClassNames.button_previous,
      ),
      button_next: cn(
        buttonVariants({ variant: buttonVariant }),
        "h-(--cell-size) w-(--cell-size) select-none p-0 aria-disabled:opacity-50",
        defaultClassNames.button_next,
      ),
      month_caption: cn(
        "flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)",
        defaultClassNames.month_caption,
      ),
      dropdowns: cn(
        "flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium",
        defaultClassNames.dropdowns,
      ),
      dropdown_root: cn(
        "has-focus:border-ring border-input shadow-xs has-focus:ring-ring/50 has-focus:ring-[3px] relative rounded-md border",
        defaultClassNames.dropdown_root,
      ),
      dropdown: cn("bg-popover absolute inset-0 opacity-0", defaultClassNames.dropdown),
      caption_label: cn(
        "select-none font-medium",
        captionLayout === "label"
          ? "text-sm"
          : "[&>svg]:text-muted-foreground flex h-8 items-center gap-1 rounded-md pl-2 pr-1 text-sm [&>svg]:size-3.5",
        defaultClassNames.caption_label,
      ),
      table: "w-full border-collapse",
      weekdays: cn("flex", defaultClassNames.weekdays),
      weekday: cn(
        "text-muted-foreground flex-1 select-none rounded-md text-[0.8rem] font-normal",
        defaultClassNames.weekday,
      ),
      week: cn("mt-2 flex w-full", defaultClassNames.week),
      week_number_header: cn("w-(--cell-size) select-none", defaultClassNames.week_number_header),
      week_number: cn(
        "text-muted-foreground select-none text-[0.8rem]",
        defaultClassNames.week_number,
      ),
      day: cn(
        "group/day relative aspect-square h-full w-full select-none p-0 text-center [&:first-child[data-selected=true]_button]:rounded-l-md [&:last-child[data-selected=true]_button]:rounded-r-md",
        defaultClassNames.day,
      ),
      range_start: cn("bg-accent rounded-l-md", defaultClassNames.range_start),
      range_middle: cn("rounded-none", defaultClassNames.range_middle),
      range_end: cn("bg-accent rounded-r-md", defaultClassNames.range_end),
      today: cn(
        "bg-accent text-accent-foreground rounded-md data-[selected=true]:rounded-none",
        defaultClassNames.today,
      ),
      outside: cn(
        "text-muted-foreground aria-selected:text-muted-foreground",
        defaultClassNames.outside,
      ),
      disabled: cn("text-muted-foreground opacity-50", defaultClassNames.disabled),
      hidden: cn("invisible", defaultClassNames.hidden),
      ...classNames,
    },
    components: {
      Root: ({ className, rootRef, ...props }) => {
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
          "data-slot": "calendar",
          ref: rootRef,
          className: cn(className),
          ...props,
        });
      },
      Chevron: ({ className, orientation, ...props }) => {
        if (orientation === "left")
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {
            className: cn("size-4", className),
            ...props,
          });
        if (orientation === "right")
          return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
            className: cn("size-4", className),
            ...props,
          });
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
          className: cn("size-4", className),
          ...props,
        });
      },
      DayButton: CalendarDayButton,
      WeekNumber: ({ children, ...props }) => {
        return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
          ...props,
          children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "flex size-(--cell-size) items-center justify-center text-center",
            children,
          }),
        });
      },
      ...components,
    },
    ...props,
  });
}
function CalendarDayButton({ className, day, modifiers, ...props }) {
  const defaultClassNames = getDefaultClassNames();
  const ref = import_react.useRef(null);
  import_react.useEffect(() => {
    if (modifiers.focused) ref.current?.focus();
  }, [modifiers.focused]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
    ref,
    variant: "ghost",
    size: "icon",
    "data-day": day.date.toLocaleDateString(),
    "data-selected-single":
      modifiers.selected &&
      !modifiers.range_start &&
      !modifiers.range_end &&
      !modifiers.range_middle,
    "data-range-start": modifiers.range_start,
    "data-range-end": modifiers.range_end,
    "data-range-middle": modifiers.range_middle,
    className: cn(
      "data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground data-[range-middle=true]:bg-accent data-[range-middle=true]:text-accent-foreground data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground group-data-[focused=true]/day:border-ring group-data-[focused=true]/day:ring-ring/50 flex aspect-square h-auto w-full min-w-(--cell-size) flex-col gap-1 font-normal leading-none data-[range-end=true]:rounded-md data-[range-middle=true]:rounded-none data-[range-start=true]:rounded-md group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:ring-[3px] [&>span]:text-xs [&>span]:opacity-70",
      defaultClassNames.day,
      className,
    ),
    ...props,
  });
}
function Header({ title, desc, action }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "flex items-start justify-between gap-3",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
            className: "text-xl font-bold",
            children: title,
          }),
          desc &&
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
              className: "text-sm text-muted-foreground",
              children: desc,
            }),
        ],
      }),
      action,
    ],
  });
}
function Field({ label, children, full }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
    className: `block text-xs font-medium text-muted-foreground ${full ? "md:col-span-2" : ""}`,
    children: [
      label,
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: "mt-1",
        children,
      }),
    ],
  });
}
function Input({ value, onChange, placeholder, className = "", type = "text" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
    type,
    value,
    onChange: (e) => onChange(e.target.value),
    placeholder,
    className: `w-full rounded-xl border border-border bg-background/60 px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 ${className}`,
  });
}
function MonthYearPicker({ value, onChange, placeholder, disabled }) {
  let date;
  if (value) {
    date = parse(value, "MMMM yyyy", /* @__PURE__ */ new Date());
    if (isNaN(date.getTime())) {
      const [y, m] = value.split("-");
      if (y && m) date = new Date(parseInt(y), parseInt(m) - 1, 1);
      else date = void 0;
    }
  }
  const [isOpen, setIsOpen] = (0, import_react.useState)(false);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
    open: isOpen,
    onOpenChange: setIsOpen,
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
        asChild: true,
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
          disabled,
          className: `w-full rounded-xl border border-border bg-background/60 px-3 py-2 text-sm text-left flex items-center justify-between outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 ${!date ? "text-muted-foreground" : ""} ${disabled ? "opacity-50 cursor-not-allowed" : ""}`,
          children: [
            date ? format(date, "MMMM yyyy") : placeholder || "Select Date",
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar$1, {
              className: "h-4 w-4 opacity-50",
            }),
          ],
        }),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContent, {
        className: "w-auto p-0 z-[200]",
        align: "start",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, {
          mode: "single",
          selected: date,
          onSelect: (d) => {
            if (d) {
              onChange(format(d, "MMMM yyyy"));
              setIsOpen(false);
            }
          },
          initialFocus: true,
          captionLayout: "dropdown",
          fromYear: 1990,
          toYear: 2035,
        }),
      }),
    ],
  });
}
function Textarea({ value, onChange, placeholder, rows = 3, className = "" }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
    value,
    onChange: (e) => onChange(e.target.value),
    placeholder,
    rows,
    className: `w-full rounded-xl border border-border bg-background/60 px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 ${className}`,
  });
}
function SaveBar({ onClick, loading }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className: "flex justify-end",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
      onClick,
      disabled: loading,
      className:
        "inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow hover:scale-[1.02] transition-transform disabled:opacity-60",
      children: [
        loading
          ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
              className: "h-4 w-4 animate-spin",
            })
          : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-4 w-4" }),
        " Save changes",
      ],
    }),
  });
}
function AddBtn({ onClick, disabled }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
    onClick,
    disabled,
    className:
      "flex items-center gap-1 rounded-xl bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground shadow-glow transition-transform hover:scale-105 active:scale-100 disabled:opacity-50 disabled:hover:scale-100",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-3.5 w-3.5" }),
      " Add",
    ],
  });
}
function RowActions({ onSave, onDelete, saving }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "mt-3 flex justify-end gap-2",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
        onClick: onDelete,
        className:
          "inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-destructive hover:bg-destructive/10",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3.5 w-3.5" }),
          " Delete",
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
        onClick: onSave,
        disabled: saving,
        className:
          "inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:scale-[1.04] transition-transform",
        children: [
          saving
            ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
                className: "h-3.5 w-3.5 animate-spin",
              })
            : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-3.5 w-3.5" }),
          " ",
          "Save",
        ],
      }),
    ],
  });
}
function Empty({ label }) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className:
      "rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground",
    children: label,
  });
}
function ImageUpload({ onUpload, multiple = false }) {
  const [uploading, setUploading] = (0, import_react.useState)(false);
  const mounted = (0, import_react.useRef)(true);
  (0, import_react.useEffect)(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  const handleUpload = async (e) => {
    try {
      const files = e.target.files;
      if (!files || files.length === 0) return;
      setUploading(true);
      const newUrls = [];
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const fileExt = file.name.split(".").pop();
        const filePath = `${`${Math.random().toString(36).substring(2)}.${fileExt}`}`;
        const { error: uploadError } = await supabase.storage
          .from("portfolio-media")
          .upload(filePath, file);
        if (uploadError) throw uploadError;
        const { data } = supabase.storage.from("portfolio-media").getPublicUrl(filePath);
        newUrls.push(data.publicUrl);
      }
      onUpload(newUrls);
    } catch (error) {
      toast.error(error.message || "Error uploading image");
    } finally {
      if (mounted.current) setUploading(false);
      e.target.value = "";
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
    className:
      "flex w-fit cursor-pointer items-center gap-2 rounded-xl border border-dashed border-border px-4 py-2 hover:bg-secondary transition-colors",
    children: [
      uploading
        ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
            className: "h-4 w-4 animate-spin",
          })
        : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-4 w-4" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
        className: "text-sm font-medium",
        children: uploading ? "Uploading..." : multiple ? "Upload Images" : "Upload Image",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
        type: "file",
        accept: "image/*",
        multiple,
        className: "hidden",
        onChange: handleUpload,
        disabled: uploading,
      }),
    ],
  });
}
objectType({
  full_name: stringType().trim().max(120).optional(),
  title: stringType().trim().max(120).optional(),
  bio: stringType().trim().max(2e3).optional(),
  roles: stringType().max(500).optional(),
  email: stringType().email().max(255).or(literalType("")).optional(),
  phone: stringType().max(40).optional(),
  whatsapp: stringType().max(120).optional(),
  github_url: stringType().url().max(500).or(literalType("")).optional(),
  linkedin_url: stringType().url().max(500).or(literalType("")).optional(),
  avatar_url: stringType().url().max(500).or(literalType("")).optional(),
  languages: anyType().optional(),
});
function ProfileForm() {
  const qc = useQueryClient();
  const { data } = useQuery({
    queryKey: ["profile"],
    queryFn: fetchProfile,
  });
  const [form, setForm] = (0, import_react.useState)({});
  const [saving, setSaving] = (0, import_react.useState)(false);
  const [isInitialized, setIsInitialized] = (0, import_react.useState)(false);
  const mounted = (0, import_react.useRef)(true);
  (0, import_react.useEffect)(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  (0, import_react.useEffect)(() => {
    if (data && !isInitialized) {
      let rolesText = "";
      if (typeof data.roles === "string") rolesText = data.roles.replace(/[[\]"]/g, "");
      else if (Array.isArray(data.roles)) rolesText = data.roles.join(", ").replace(/[[\]"]/g, "");
      setForm({
        id: data.id,
        full_name: data.full_name || "",
        title: data.title || "",
        bio: data.bio || "",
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
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
      className: "mx-auto my-12 h-6 w-6 animate-spin text-muted-foreground",
    });
  const save = async () => {
    setSaving(true);
    try {
      const rolesArray = (form.rolesText || "")
        .split(",")
        .map((r) => r.trim())
        .filter(Boolean);
      (form.full_name,
        form.title,
        form.bio,
        form.email,
        form.phone,
        form.whatsapp,
        form.github_url,
        form.linkedin_url,
        form.avatar_url,
        form.languages);
      const updatePayload = {
        full_name: form.full_name || "",
        title: form.title || "",
        bio: form.bio || "",
        roles: rolesArray,
        email: form.email || null,
        phone: form.phone || null,
        whatsapp: form.whatsapp || null,
        github_url: form.github_url || null,
        linkedin_url: form.linkedin_url || null,
        avatar_url: form.avatar_url || null,
        languages: form.languages || [],
      };
      const { error } = await supabase.from("profile").update(updatePayload).eq("id", data.id);
      if (error) throw error;
      const { data: freshData, error: fetchError } = await supabase
        .from("profile")
        .select("*")
        .eq("id", data.id)
        .single();
      if (!fetchError && freshData) {
        let rolesText = "";
        if (typeof freshData.roles === "string") rolesText = freshData.roles.replace(/[[\]"]/g, "");
        else if (Array.isArray(freshData.roles))
          rolesText = freshData.roles.join(", ").replace(/[[\]"]/g, "");
        setForm({
          id: freshData.id,
          full_name: freshData.full_name || "",
          title: freshData.title || "",
          bio: freshData.bio || "",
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
      qc.invalidateQueries({ queryKey: ["profile"] });
    } catch {
      toast.error("Update failed, please check your connection.");
    } finally {
      if (mounted.current) setSaving(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "space-y-4",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {
        title: "Profile & Contact",
        desc: "Update your headline, bio, and contact channels.",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "grid gap-4 md:grid-cols-2",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
            label: "Full name",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
              value: form.full_name || "",
              onChange: (v) =>
                setForm((f) => ({
                  ...f,
                  full_name: v,
                })),
            }),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
            label: "Headline / title",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
              value: form.title || "",
              onChange: (v) =>
                setForm((f) => ({
                  ...f,
                  title: v,
                })),
            }),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
            label: "Bio",
            full: true,
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
              value: form.bio || "",
              onChange: (v) =>
                setForm((f) => ({
                  ...f,
                  bio: v,
                })),
            }),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
            label: "Typing roles (comma separated)",
            full: true,
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
              value: form.rolesText || "",
              onChange: (v) =>
                setForm((f) => ({
                  ...f,
                  rolesText: v,
                })),
            }),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
            label: "Email",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
              value: form.email || "",
              onChange: (v) =>
                setForm((f) => ({
                  ...f,
                  email: v,
                })),
            }),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
            label: "Phone",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
              value: form.phone || "",
              onChange: (v) =>
                setForm((f) => ({
                  ...f,
                  phone: v,
                })),
            }),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
            label: "WhatsApp number or link",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
              value: form.whatsapp || "",
              onChange: (v) =>
                setForm((f) => ({
                  ...f,
                  whatsapp: v,
                })),
            }),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
            label: "Avatar Image",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
              className: "flex flex-col gap-2",
              children: !form.avatar_url
                ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageUpload, {
                    onUpload: (urls) =>
                      setForm((f) => ({
                        ...f,
                        avatar_url: urls[0],
                      })),
                  })
                : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                    className: "flex items-center gap-4 mt-1",
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                        src: form.avatar_url,
                        alt: "Avatar",
                        className: "w-24 h-24 rounded-full object-cover border-2 border-border",
                      }),
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                        className: "flex flex-col gap-2",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageUpload, {
                            onUpload: (urls) =>
                              setForm((f) => ({
                                ...f,
                                avatar_url: urls[0],
                              })),
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                            type: "button",
                            onClick: () =>
                              setForm((f) => ({
                                ...f,
                                avatar_url: "",
                              })),
                            className:
                              "text-destructive hover:underline text-xs text-left px-2 py-1",
                            children: "Remove",
                          }),
                        ],
                      }),
                    ],
                  }),
            }),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
            label: "GitHub URL",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
              value: form.github_url || "",
              onChange: (v) =>
                setForm((f) => ({
                  ...f,
                  github_url: v,
                })),
            }),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
            label: "LinkedIn URL",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
              value: form.linkedin_url || "",
              onChange: (v) =>
                setForm((f) => ({
                  ...f,
                  linkedin_url: v,
                })),
            }),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "md:col-span-2 space-y-2 mt-2 border-t border-border pt-4",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
                className: "block text-xs font-medium text-muted-foreground",
                children: "Languages",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "grid gap-2",
                children: [
                  (form.languages || []).map((lang, idx) =>
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                      "div",
                      {
                        className: "flex gap-2 items-center",
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                            value: lang.name,
                            onChange: (v) => {
                              const n = [...(form.languages || [])];
                              n[idx].name = v;
                              setForm((f) => ({
                                ...f,
                                languages: n,
                              }));
                            },
                            placeholder: "Language (e.g. English)",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                            value: lang.proficiency,
                            onChange: (v) => {
                              const n = [...(form.languages || [])];
                              n[idx].proficiency = v;
                              setForm((f) => ({
                                ...f,
                                languages: n,
                              }));
                            },
                            placeholder: "Proficiency (e.g. Native)",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                            value: String(lang.percentage),
                            onChange: (v) => {
                              const n = [...(form.languages || [])];
                              n[idx].percentage = Number(v) || 0;
                              setForm((f) => ({
                                ...f,
                                languages: n,
                              }));
                            },
                            placeholder: "% (0-100)",
                          }),
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                            type: "button",
                            onClick: () =>
                              setForm((f) => ({
                                ...f,
                                languages: (f.languages || []).filter((_, i) => i !== idx),
                              })),
                            className:
                              "text-destructive font-bold px-3 py-2 bg-background/60 border border-border hover:bg-destructive/10 rounded-xl",
                            children: "X",
                          }),
                        ],
                      },
                      idx,
                    ),
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                    type: "button",
                    onClick: () =>
                      setForm((f) => ({
                        ...f,
                        languages: [
                          ...(f.languages || []),
                          {
                            name: "",
                            proficiency: "",
                            percentage: 0,
                          },
                        ],
                      })),
                    className:
                      "text-sm text-primary font-medium w-max px-3 py-1.5 rounded-lg hover:bg-primary/10 border border-primary/20",
                    children: "+ Add Language",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SaveBar, {
        onClick: save,
        loading: saving,
      }),
    ],
  });
}
var Checkbox = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox$1, {
    ref,
    className: cn(
      "grid place-content-center peer h-4 w-4 shrink-0 rounded-sm border border-primary shadow cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground",
      className,
    ),
    ...props,
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckboxIndicator, {
      className: cn("grid place-content-center text-current"),
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }),
    }),
  }),
);
Checkbox.displayName = Checkbox$1.displayName;
function WorkExperienceManager() {
  useQueryClient();
  const { data = [] } = useQuery({
    queryKey: ["work"],
    queryFn: fetchWorkExperience,
  });
  const [isAdding, setIsAdding] = (0, import_react.useState)(false);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "space-y-4",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {
        title: "Work Experience",
        desc: "Manage your professional experience.",
        action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddBtn, {
          onClick: () => setIsAdding(true),
          disabled: isAdding,
        }),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "space-y-3",
        children: [
          isAdding &&
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkExperienceRow, {
              item: {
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
              },
              onCancel: () => setIsAdding(false),
              isNew: true,
            }),
          data.map((a) =>
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkExperienceRow, { item: a }, a.id),
          ),
          data.length === 0 &&
            !isAdding &&
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, { label: "No entries yet" }),
        ],
      }),
    ],
  });
}
function WorkExperienceRow({ item, onCancel, isNew }) {
  const qc = useQueryClient();
  const [f, setF] = (0, import_react.useState)(item);
  const [saving, setSaving] = (0, import_react.useState)(false);
  const mounted = (0, import_react.useRef)(true);
  (0, import_react.useEffect)(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  const save = async () => {
    if (!(f.job_title || "").trim() || !(f.company || "").trim() || !(f.start_date || "").trim())
      return toast.error("Job title, company, and start date are required");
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
        const { error } = await supabase.from("work_experience").insert(payload);
        if (error) throw error;
        if (onCancel) onCancel();
      } else {
        const { error } = await supabase.from("work_experience").update(payload).eq("id", item.id);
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
      const { error } = await supabase.from("work_experience").delete().eq("id", item.id);
      if (error) throw error;
      qc.invalidateQueries({ queryKey: ["work"] });
    } catch {
      toast.error("Delete failed, please check your connection.");
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "glass rounded-2xl p-4",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "grid gap-3 md:grid-cols-2 lg:grid-cols-4",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
            value: f.job_title || "",
            onChange: (v) =>
              setF({
                ...f,
                job_title: v,
              }),
            placeholder: "Job Title",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
            value: f.company || "",
            onChange: (v) =>
              setF({
                ...f,
                company: v,
              }),
            placeholder: "Company",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "flex flex-col gap-2",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonthYearPicker, {
              value: f.start_date || "",
              onChange: (v) =>
                setF({
                  ...f,
                  start_date: v,
                }),
              placeholder: "Select Start Date",
            }),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "flex flex-col gap-2",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonthYearPicker, {
                value: f.end_date || "",
                onChange: (v) =>
                  setF({
                    ...f,
                    end_date: v,
                  }),
                placeholder: f.is_ongoing ? "Expected End Date" : "Select End Date",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center space-x-2 mt-1",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
                    id: `ongoing-work-${item.id}`,
                    checked: f.is_ongoing || false,
                    onCheckedChange: (c) =>
                      setF({
                        ...f,
                        is_ongoing: !!c,
                      }),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
                    htmlFor: `ongoing-work-${item.id}`,
                    className:
                      "text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
                    children: "Ongoing / Currently Working",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
        value: f.description ?? "",
        onChange: (v) =>
          setF({
            ...f,
            description: v,
          }),
        placeholder: "Description",
        className: "mt-3",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "mt-3 rounded-xl border border-primary/20 bg-primary/5 p-3 space-y-3",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "flex items-center gap-2",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                type: "button",
                onClick: () =>
                  setF({
                    ...f,
                    is_featured_cv: !f.is_featured_cv,
                  }),
                className: `flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-semibold border transition-colors ${f.is_featured_cv ? "bg-amber-400/20 border-amber-400/50 text-amber-500" : "bg-background/60 border-border text-muted-foreground hover:border-amber-400/50 hover:text-amber-500"}`,
                "aria-pressed": f.is_featured_cv,
                id: `feat-cv-work-${item.id}`,
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
                    className: `h-3.5 w-3.5 ${f.is_featured_cv ? "fill-amber-400 text-amber-400" : ""}`,
                  }),
                  "Feature in CV",
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                className: "text-[11px] text-muted-foreground",
                children: "Mark this entry to appear on your generated CV",
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
            value: f.cv_description ?? "",
            onChange: (v) =>
              setF({
                ...f,
                cv_description: v,
              }),
            placeholder: "Short CV Description (concise bullet-point style summary for your CV)",
            rows: 2,
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RowActions, {
        onSave: save,
        onDelete: remove,
        saving,
      }),
    ],
  });
}
var labelVariants = cva(
  "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
);
var Label = import_react.forwardRef(({ className, ...props }, ref) =>
  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root, {
    ref,
    className: cn(labelVariants(), className),
    ...props,
  }),
);
Label.displayName = Root.displayName;
var RadioGroup = import_react.forwardRef(({ className, ...props }, ref) => {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroup$1, {
    className: cn("grid gap-2", className),
    ...props,
    ref,
  });
});
RadioGroup.displayName = RadioGroup$1.displayName;
var RadioGroupItem = import_react.forwardRef(({ className, ...props }, ref) => {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem$1, {
    ref,
    className: cn(
      "aspect-square h-4 w-4 rounded-full border border-primary text-primary shadow cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
      className,
    ),
    ...props,
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupIndicator, {
      className: "flex items-center justify-center",
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, {
        className: "h-3.5 w-3.5 fill-primary",
      }),
    }),
  });
});
RadioGroupItem.displayName = RadioGroupItem$1.displayName;
function AcademicsManager() {
  useQueryClient();
  const { data = [] } = useQuery({
    queryKey: ["academics"],
    queryFn: fetchAcademics,
  });
  const [isAdding, setIsAdding] = (0, import_react.useState)(false);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "space-y-4",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {
        title: "Education",
        desc: "Manage your academic timeline.",
        action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddBtn, {
          onClick: () => setIsAdding(true),
          disabled: isAdding,
        }),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "space-y-3",
        children: [
          isAdding &&
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AcademicRow, {
              item: {
                id: "new",
                degree: "",
                institution: "",
                start_date: "",
                end_date: "",
                cgpa: "",
                achievements: "",
                sort_order: data.length + 1,
              },
              onCancel: () => setIsAdding(false),
              isNew: true,
            }),
          data.map((a) =>
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AcademicRow, { item: a }, a.id),
          ),
          data.length === 0 &&
            !isAdding &&
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, { label: "No entries yet" }),
        ],
      }),
    ],
  });
}
function AcademicRow({ item, onCancel, isNew }) {
  const qc = useQueryClient();
  const [f, setF] = (0, import_react.useState)(item);
  const [saving, setSaving] = (0, import_react.useState)(false);
  const mounted = (0, import_react.useRef)(true);
  (0, import_react.useEffect)(() => {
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
    )
      return toast.error("Degree, institution, start date and end date are required");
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
        const { error } = await supabase.from("academics").insert(payload);
        if (error) {
          console.error("Supabase insert error:", error);
          throw error;
        }
        if (onCancel) onCancel();
      } else {
        const { error } = await supabase.from("academics").update(payload).eq("id", item.id);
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
      const { error } = await supabase.from("academics").delete().eq("id", item.id);
      if (error) throw error;
      qc.invalidateQueries({ queryKey: ["academics"] });
    } catch {
      toast.error("Delete failed, please check your connection.");
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "glass rounded-2xl p-4",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "grid gap-3 md:grid-cols-2 lg:grid-cols-4",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
            value: f.degree || "",
            onChange: (v) =>
              setF({
                ...f,
                degree: v,
              }),
            placeholder: "Degree",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
            value: f.institution || "",
            onChange: (v) =>
              setF({
                ...f,
                institution: v,
              }),
            placeholder: "Institution",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "flex flex-col gap-2",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonthYearPicker, {
              value: f.start_date || "",
              onChange: (v) =>
                setF({
                  ...f,
                  start_date: v,
                }),
              placeholder: "Select Start Date",
            }),
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
            className: "flex flex-col gap-2",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonthYearPicker, {
                value: f.end_date || "",
                onChange: (v) =>
                  setF({
                    ...f,
                    end_date: v,
                  }),
                placeholder: f.is_ongoing ? "Expected End Date" : "Select End Date",
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center space-x-2 mt-1",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
                    id: `ongoing-${item.id}`,
                    checked: f.is_ongoing || false,
                    onCheckedChange: (c) =>
                      setF({
                        ...f,
                        is_ongoing: !!c,
                      }),
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
                    htmlFor: `ongoing-${item.id}`,
                    className:
                      "text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
                    children: "Ongoing / Currently Enrolled",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "mt-3 flex flex-col md:flex-row gap-4 md:items-center",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(RadioGroup, {
            value: f.score_type || "CGPA",
            onValueChange: (v) =>
              setF({
                ...f,
                score_type: v,
              }),
            className: "flex space-x-4",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center space-x-2",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
                    value: "CGPA",
                    id: `cgpa-${item.id}`,
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
                    htmlFor: `cgpa-${item.id}`,
                    children: "CGPA",
                  }),
                ],
              }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "flex items-center space-x-2",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
                    value: "Grade",
                    id: `grade-${item.id}`,
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
                    htmlFor: `grade-${item.id}`,
                    children: "Grade",
                  }),
                ],
              }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
            value: f.cgpa || "",
            onChange: (v) =>
              setF({
                ...f,
                cgpa: v,
              }),
            placeholder: f.score_type === "Grade" ? "e.g., A+" : "e.g., 3.8",
            className: "max-w-[200px]",
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
        value: f.achievements ?? "",
        onChange: (v) =>
          setF({
            ...f,
            achievements: v,
          }),
        placeholder: "Achievements (optional)",
        className: "mt-3",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RowActions, {
        onSave: save,
        onDelete: remove,
        saving,
      }),
    ],
  });
}
function SkillsManager() {
  useQueryClient();
  const { data = [] } = useQuery({
    queryKey: ["skills"],
    queryFn: fetchSkills,
  });
  const [isAdding, setIsAdding] = (0, import_react.useState)(false);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "space-y-4",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {
        title: "Skills",
        desc: "Manage technical skills and proficiency.",
        action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddBtn, {
          onClick: () => setIsAdding(true),
          disabled: isAdding,
        }),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "grid gap-3 md:grid-cols-2",
        children: [
          isAdding &&
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkillRow, {
              item: {
                id: "new",
                name: "",
              },
              onCancel: () => setIsAdding(false),
              isNew: true,
            }),
          data.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkillRow, { item: s }, s.id)),
          data.length === 0 &&
            !isAdding &&
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, { label: "No skills yet" }),
        ],
      }),
    ],
  });
}
function SkillRow({ item, onCancel, isNew }) {
  const qc = useQueryClient();
  const [f, setF] = (0, import_react.useState)(item);
  const [saving, setSaving] = (0, import_react.useState)(false);
  const mounted = (0, import_react.useRef)(true);
  (0, import_react.useEffect)(() => {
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
        const { error } = await supabase.from("skills").insert(payload);
        if (error) {
          console.error("Supabase insert error:", error);
          throw error;
        }
        if (onCancel) onCancel();
      } else {
        const { error } = await supabase.from("skills").update(payload).eq("id", item.id);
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
      const { error } = await supabase.from("skills").delete().eq("id", item.id);
      if (error) throw error;
      qc.invalidateQueries({ queryKey: ["skills"] });
    } catch {
      toast.error("Delete failed, please check your connection.");
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "glass rounded-2xl p-4 flex items-center gap-3",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
        value: f.name ?? "",
        onChange: (v) =>
          setF({
            ...f,
            name: v,
          }),
        placeholder: "Skill Name (e.g., React.js)",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RowActions, {
        onSave: save,
        onDelete: remove,
        saving,
      }),
    ],
  });
}
function CategoriesManager() {
  useQueryClient();
  const { data = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  });
  const [isAdding, setIsAdding] = (0, import_react.useState)(false);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "space-y-4",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {
        title: "Categories",
        desc: "Manage project categories.",
        action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddBtn, {
          onClick: () => setIsAdding(true),
          disabled: isAdding,
        }),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "grid gap-3 md:grid-cols-2",
        children: [
          isAdding &&
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryRow, {
              item: {
                id: "new",
                name: "",
              },
              onCancel: () => setIsAdding(false),
              isNew: true,
            }),
          data.map((s) =>
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryRow, { item: s }, s.id),
          ),
          data.length === 0 &&
            !isAdding &&
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, { label: "No categories yet" }),
        ],
      }),
    ],
  });
}
function CategoryRow({ item, onCancel, isNew }) {
  const qc = useQueryClient();
  const [f, setF] = (0, import_react.useState)(item);
  const [saving, setSaving] = (0, import_react.useState)(false);
  const mounted = (0, import_react.useRef)(true);
  (0, import_react.useEffect)(() => {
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
        const { error } = await supabase.from("categories").insert(payload);
        if (error) throw error;
        if (onCancel) onCancel();
      } else {
        const { error } = await supabase.from("categories").update(payload).eq("id", item.id);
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
      const { error } = await supabase.from("categories").delete().eq("id", item.id);
      if (error) throw error;
      qc.invalidateQueries({ queryKey: ["categories"] });
    } catch {
      toast.error("Delete failed, please check your connection.");
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "glass rounded-xl p-3 flex items-center justify-between",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
        value: f.name || "",
        onChange: (v) =>
          setF({
            ...f,
            name: v,
          }),
        placeholder: "Category name",
        className: "max-w-[200px]",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RowActions, {
        onSave: save,
        onDelete: remove,
        saving,
      }),
    ],
  });
}
var getTechArray = (tech) => {
  if (!tech) return [];
  if (Array.isArray(tech)) return tech.map((s) => String(s).trim()).filter(Boolean);
  if (typeof tech === "string") {
    const trimmed = tech.trim();
    if (trimmed.startsWith("[") && trimmed.endsWith("]"))
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) return parsed.map((s) => String(s).trim()).filter(Boolean);
      } catch {}
    return trimmed
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
};
/** Ensures a URL has an http/https scheme so it routes externally. */
var formatExternalUrl = (url) => {
  if (!url) return "";
  const trimmed = url.trim();
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) return trimmed;
  return `https://${trimmed}`;
};
function ProjectsManager() {
  const qc = useQueryClient();
  const { data = [] } = useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects,
  });
  const [editing, setEditing] = (0, import_react.useState)(null);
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
    });
  };
  const remove = async (id) => {
    if (!confirm("Delete this project?")) return;
    try {
      const { error } = await supabase.from("projects").delete().eq("id", id);
      if (error) throw error;
      qc.invalidateQueries({ queryKey: ["projects"] });
    } catch {
      toast.error("Delete failed, please check your connection.");
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "space-y-4",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {
        title: "Projects",
        desc: "Full CRUD: create, edit, and remove showcase projects.",
        action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AddBtn, { onClick: add }),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
        className: "overflow-hidden rounded-2xl border border-border/50",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
          className: "w-full text-sm",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
              className:
                "bg-secondary/50 text-left text-xs uppercase tracking-wider text-muted-foreground",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
                    className: "px-4 py-3",
                    children: "Title",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
                    className: "px-4 py-3 hidden md:table-cell",
                    children: "Date",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
                    className: "px-4 py-3 hidden md:table-cell",
                    children: "Tech",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
                    className: "px-4 py-3 hidden md:table-cell",
                    children: "Live",
                  }),
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
                    className: "px-4 py-3 text-right",
                    children: "Actions",
                  }),
                ],
              }),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tbody", {
              children: [
                data.map((p) =>
                  /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                    "tr",
                    {
                      className: "border-t border-border/50",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                          className: "px-4 py-3 font-medium",
                          children: p.title ?? "",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                          className: "px-4 py-3 text-muted-foreground hidden md:table-cell",
                          children: p.project_date
                            ? format(new Date(p.project_date), "MMM yyyy")
                            : "—",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                          className: "px-4 py-3 text-muted-foreground hidden md:table-cell",
                          children: getTechArray(p.technologies).slice(0, 3).join(", "),
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                          className: "px-4 py-3 hidden md:table-cell",
                          children:
                            p.live_url &&
                            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
                              href: formatExternalUrl(p.live_url),
                              target: "_blank",
                              rel: "noopener noreferrer",
                              className: "inline-flex items-center gap-1 text-primary",
                              children: [
                                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
                                  className: "h-3 w-3",
                                }),
                                " Open",
                              ],
                            }),
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
                          className: "px-4 py-3 text-right",
                          children: [
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                              onClick: () => setEditing(p),
                              className:
                                "rounded-lg px-3 py-1 text-xs font-semibold hover:bg-secondary",
                              children: "Edit",
                            }),
                            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                              onClick: () => remove(p.id),
                              className:
                                "rounded-lg px-3 py-1 text-xs font-semibold text-destructive hover:bg-destructive/10",
                              children: "Delete",
                            }),
                          ],
                        }),
                      ],
                    },
                    p.id,
                  ),
                ),
                data.length === 0 &&
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
                      colSpan: 5,
                      className: "p-8 text-center text-sm text-muted-foreground",
                      children: "No projects yet",
                    }),
                  }),
              ],
            }),
          ],
        }),
      }),
      editing &&
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectEditor, {
          project: editing,
          onClose: () => setEditing(null),
        }),
    ],
  });
}
function SortableImageThumb({ url, onRemove }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: url,
  });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    ref: setNodeRef,
    style: {
      transform: CSS.Transform.toString(transform),
      transition,
      opacity: isDragging ? 0.4 : 1,
      zIndex: isDragging ? 50 : "auto",
    },
    className: "group relative aspect-video rounded-lg overflow-hidden border border-border",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
        src: url,
        className: "w-full h-full object-cover",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
        type: "button",
        ...attributes,
        ...listeners,
        className:
          "absolute top-1 left-1 rounded bg-black/60 p-1 text-white opacity-0 transition-opacity group-hover:opacity-100 cursor-grab active:cursor-grabbing",
        "aria-label": "Drag to reorder",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GripVertical, {
          className: "h-3 w-3",
        }),
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
        type: "button",
        onClick: onRemove,
        className:
          "absolute top-1 right-1 rounded bg-black/60 p-1 text-white opacity-0 transition-opacity group-hover:opacity-100",
        "aria-label": "Remove image",
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-3 w-3" }),
      }),
    ],
  });
}
function ProjectEditor({ project, onClose }) {
  const qc = useQueryClient();
  const [f, setF] = (0, import_react.useState)({
    ...project,
    techText: getTechArray(project.technologies).join(", "),
    projectImages: project.project_images ?? [],
    imagesText: (project.images ?? []).join("\n"),
  });
  const [saving, setSaving] = (0, import_react.useState)(false);
  const mounted = (0, import_react.useRef)(true);
  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));
  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  });
  (0, import_react.useEffect)(() => {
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
        const { error } = await supabase.from("projects").insert(payload);
        if (error) {
          console.error("Supabase insert error:", error);
          throw error;
        }
      } else {
        const { error } = await supabase.from("projects").update(payload).eq("id", project.id);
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
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className:
      "fixed inset-0 z-[100] flex items-start justify-center pt-[10vh] bg-background/70 p-4 backdrop-blur-md",
    onClick: onClose,
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className:
        "glass-strong w-full max-w-3xl rounded-3xl shadow-2xl flex flex-col max-h-[85vh] overflow-hidden",
      onClick: (e) => e.stopPropagation(),
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className:
            "px-6 pt-6 pb-4 border-b border-border/30 flex items-center justify-between shrink-0",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
                  className: "text-lg font-bold",
                  children: project.id === "new" ? "Add Project" : "Edit Project",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  className: "text-xs text-muted-foreground mt-0.5",
                  children: "Only title is required. All other fields are optional.",
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
              onClick: onClose,
              className:
                "rounded-xl px-3 py-1.5 text-sm font-semibold hover:bg-secondary transition-colors",
              "aria-label": "Close",
              children: "✕",
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className: "flex-1 overflow-y-auto px-6 py-5 space-y-4",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
              label: "Title *",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                value: f.title,
                onChange: (v) =>
                  setF({
                    ...f,
                    title: v,
                  }),
                placeholder: "Project title",
              }),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
              label: "Project Date (optional)",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MonthYearPicker, {
                value: f.project_date ?? "",
                onChange: (v) =>
                  setF({
                    ...f,
                    project_date: v,
                  }),
                placeholder: "Select Date",
              }),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
              label: "Category (optional)",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
                value: f.category_id || "",
                onChange: (e) =>
                  setF({
                    ...f,
                    category_id: e.target.value,
                  }),
                className:
                  "w-full rounded-xl border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
                    value: "",
                    children: "Select a category",
                  }),
                  categories.map((c) =>
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                      "option",
                      {
                        value: c.id,
                        children: c.name,
                      },
                      c.id,
                    ),
                  ),
                ],
              }),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
              label: "Cover Image (optional)",
              full: true,
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                className: "flex flex-col gap-2",
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageUpload, {
                    onUpload: (urls) =>
                      setF((prev) => ({
                        ...prev,
                        cover_image: urls[0],
                      })),
                  }),
                  f.cover_image &&
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                      className: "flex items-center gap-2 mt-1 rounded-xl border border-border p-2",
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
                          src: f.cover_image,
                          alt: "Cover",
                          className: "h-10 w-10 rounded object-cover",
                        }),
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
                          type: "button",
                          onClick: () =>
                            setF((prev) => ({
                              ...prev,
                              cover_image: "",
                            })),
                          className: "text-destructive hover:underline text-xs p-1 ml-auto",
                          children: "Remove",
                        }),
                      ],
                    }),
                ],
              }),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
              label: "Full description (optional)",
              full: true,
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
                value: f.description ?? "",
                onChange: (v) =>
                  setF({
                    ...f,
                    description: v,
                  }),
                rows: 5,
                placeholder: "Detailed project description",
              }),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "rounded-xl border border-primary/20 bg-primary/5 p-3 space-y-3",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "flex items-center gap-2",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                      type: "button",
                      onClick: () =>
                        setF({
                          ...f,
                          is_featured_cv: !f.is_featured_cv,
                        }),
                      className: `flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-semibold border transition-colors ${f.is_featured_cv ? "bg-amber-400/20 border-amber-400/50 text-amber-500" : "bg-background/60 border-border text-muted-foreground hover:border-amber-400/50 hover:text-amber-500"}`,
                      "aria-pressed": f.is_featured_cv,
                      id: `feat-cv-proj-${project.id}`,
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, {
                          className: `h-3.5 w-3.5 ${f.is_featured_cv ? "fill-amber-400 text-amber-400" : ""}`,
                        }),
                        "Feature in CV",
                      ],
                    }),
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                      className: "text-[11px] text-muted-foreground",
                      children: "Mark this project to appear on your generated CV",
                    }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
                  label: "Short CV Description (optional)",
                  full: true,
                  children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
                    value: f.cv_description ?? "",
                    onChange: (v) =>
                      setF({
                        ...f,
                        cv_description: v,
                      }),
                    rows: 2,
                    placeholder:
                      "One or two sentences for your CV — keep it tight and impact-focused",
                  }),
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
              label: "Technologies (comma separated, optional)",
              full: true,
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                value: f.techText,
                onChange: (v) =>
                  setF({
                    ...f,
                    techText: v,
                  }),
                placeholder: "React, TypeScript, Supabase…",
              }),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
                  className: "flex items-center justify-between mb-2",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                      className: "text-xs font-medium text-muted-foreground",
                      children: [
                        "Project Images",
                        " ",
                        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
                          className: "text-muted-foreground/60",
                          children: "(Optional — drag to reorder)",
                        }),
                      ],
                    }),
                    f.projectImages.length > 0 &&
                      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
                        className:
                          "rounded-full bg-primary/10 text-primary px-2 py-0.5 text-[11px] font-semibold",
                        children: [f.projectImages.length, " uploaded"],
                      }),
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageUpload, {
                  multiple: true,
                  onUpload: (urls) =>
                    setF((prev) => ({
                      ...prev,
                      projectImages: [...prev.projectImages, ...urls],
                    })),
                }),
                f.projectImages.length > 0 &&
                  /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DndContext, {
                    sensors,
                    collisionDetection: closestCenter,
                    onDragEnd: (event) => {
                      const { active, over } = event;
                      if (over && active.id !== over.id)
                        setF((prev) => {
                          const oldIndex = prev.projectImages.indexOf(active.id);
                          const newIndex = prev.projectImages.indexOf(over.id);
                          return {
                            ...prev,
                            projectImages: arrayMove(prev.projectImages, oldIndex, newIndex),
                          };
                        });
                    },
                    children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SortableContext, {
                      items: f.projectImages,
                      strategy: rectSortingStrategy,
                      children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
                        className: "mt-3 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2",
                        children: f.projectImages.map((url) =>
                          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                            SortableImageThumb,
                            {
                              url,
                              onRemove: () =>
                                setF((prev) => ({
                                  ...prev,
                                  projectImages: prev.projectImages.filter((u) => u !== url),
                                })),
                            },
                            url,
                          ),
                        ),
                      }),
                    }),
                  }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
              label: "Live URL (optional)",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                value: f.live_url ?? "",
                onChange: (v) =>
                  setF({
                    ...f,
                    live_url: v,
                  }),
                placeholder: "https://yourproject.com",
              }),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
              label: "GitHub URL (optional)",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                value: f.github_url ?? "",
                onChange: (v) =>
                  setF({
                    ...f,
                    github_url: v,
                  }),
                placeholder: "https://github.com/you/repo",
              }),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
              label: "LinkedIn Walkthrough Video URL (optional)",
              children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
                value: f.linkedin_video_url ?? "",
                onChange: (v) =>
                  setF({
                    ...f,
                    linkedin_video_url: v,
                  }),
                placeholder: "https://www.linkedin.com/posts/...",
              }),
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
          className:
            "border-t border-border/30 p-6 mt-auto flex justify-end gap-2 shrink-0 bg-background/60",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
              onClick: onClose,
              className:
                "rounded-xl px-4 py-2 text-sm font-semibold hover:bg-secondary transition-colors",
              children: "Cancel",
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
              onClick: save,
              disabled: saving,
              className:
                "inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:scale-[1.02] transition-transform disabled:opacity-60",
              children: [
                saving
                  ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
                      className: "h-4 w-4 animate-spin",
                    })
                  : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { className: "h-4 w-4" }),
                " ",
                "Save Project",
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
function ChangePasswordForm() {
  const [newPassword, setNewPassword] = (0, import_react.useState)("");
  const [confirmPassword, setConfirmPassword] = (0, import_react.useState)("");
  const [saving, setSaving] = (0, import_react.useState)(false);
  const mounted = (0, import_react.useRef)(true);
  (0, import_react.useEffect)(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  const handleChangePassword = async () => {
    if (newPassword.length < 8) {
      toast.error("New password must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }
    if (!window.confirm("Are you sure you want to update your password?")) return;
    setSaving(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;
      toast.success("Password updated successfully.");
      setNewPassword("");
      setConfirmPassword("");
    } catch {
      toast.error("Password update failed. Please try again.");
    } finally {
      if (mounted.current) setSaving(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
    className: "space-y-5 max-w-md",
    children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {
        title: "Change Password",
        desc: "Update your admin account password. You will be prompted to confirm before any change is applied.",
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "glass rounded-2xl p-5 space-y-4",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Field, {
            label: "New Password",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                type: "password",
                value: newPassword,
                minLength: 8,
                onChange: (e) => setNewPassword(e.target.value),
                placeholder: "Min. 8 characters",
                className:
                  "w-full rounded-xl border border-border bg-background/60 px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30",
              }),
              newPassword.length > 0 &&
                newPassword.length < 8 &&
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  className: "mt-1 text-[11px] text-destructive",
                  children: "Password must be at least 8 characters.",
                }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Field, {
            label: "Confirm New Password",
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
                type: "password",
                value: confirmPassword,
                minLength: 8,
                onChange: (e) => setConfirmPassword(e.target.value),
                placeholder: "Repeat new password",
                className:
                  "w-full rounded-xl border border-border bg-background/60 px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30",
              }),
              confirmPassword.length > 0 &&
                confirmPassword !== newPassword &&
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
                  className: "mt-1 text-[11px] text-destructive",
                  children: "Passwords do not match.",
                }),
            ],
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
            className: "pt-1 flex justify-end",
            children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
              onClick: handleChangePassword,
              disabled: saving || newPassword.length < 8 || newPassword !== confirmPassword,
              className:
                "inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:cursor-not-allowed",
              children: [
                saving
                  ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
                      className: "h-4 w-4 animate-spin",
                    })
                  : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, { className: "h-4 w-4" }),
                "Update Password",
              ],
            }),
          }),
        ],
      }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className:
          "rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-600 dark:text-amber-400",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Security note:" }),
          " A browser confirmation dialog will appear before your password is changed. Make sure your new password is at least 8 characters and stored securely.",
        ],
      }),
    ],
  });
}
function AdminPage() {
  const navigate = useNavigate();
  const [tab, setTab] = (0, import_react.useState)("profile");
  const [isAdmin, setIsAdmin] = (0, import_react.useState)(null);
  const mounted = (0, import_react.useRef)(true);
  const [isMounted, setIsMounted] = (0, import_react.useState)(false);
  (0, import_react.useEffect)(() => {
    setIsMounted(true);
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  (0, import_react.useEffect)(() => {
    (async () => {
      try {
        const { data: u, error: userError } = await supabase.auth.getUser();
        if (!u.user) {
          setIsAdmin(false);
          return;
        }
        const { data: roleData } = await supabase
          .from("user_roles")
          .select("role")
          .eq("user_id", u.user.id);
        const roles = roleData ?? [];
        const hasAdminRole = roles.some((r) => r.role === "admin");
        const noRolesConfigured = roles.length === 0;
        if (!mounted.current) return;
        setIsAdmin(hasAdminRole || noRolesConfigured);
      } catch (err) {
        if (mounted.current) setIsAdmin(false);
      }
    })();
  }, []);
  const signOut = async () => {
    try {
      await supabase.auth.signOut();
    } catch {}
    navigate({
      to: "/auth",
      replace: true,
    });
  };
  if (!isMounted) return null;
  if (isAdmin === false)
    return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
      className: "flex min-h-screen items-center justify-center hero-bg px-4",
      children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
        className: "glass-strong max-w-md rounded-3xl p-8 text-center",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
            className: "text-xl font-bold",
            children: "No admin access",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
            className: "mt-2 text-sm text-muted-foreground",
            children: "Your account is signed in but does not have admin privileges.",
          }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
            onClick: signOut,
            className:
              "mt-4 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground",
            children: "Sign out",
          }),
        ],
      }),
    });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
    className: "min-h-screen hero-bg",
    children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
      className: "mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 md:flex-row",
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
          className: "glass-strong h-fit rounded-2xl p-4 md:sticky md:top-6 md:w-64",
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "mb-4 flex items-center gap-2 px-2",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LayoutDashboard, {
                  className: "h-5 w-5 text-primary",
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
                  className: "font-bold",
                  children: "Admin",
                }),
              ],
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
              className: "space-y-1",
              children: [
                {
                  id: "profile",
                  label: "Profile",
                  icon: User,
                },
                {
                  id: "work",
                  label: "Work Experience",
                  icon: Briefcase,
                },
                {
                  id: "academics",
                  label: "Education",
                  icon: GraduationCap,
                },
                {
                  id: "skills",
                  label: "Skills",
                  icon: Sparkles,
                },
                {
                  id: "categories",
                  label: "Categories",
                  icon: Tags,
                },
                {
                  id: "projects",
                  label: "Projects",
                  icon: FolderKanban,
                },
                {
                  id: "password",
                  label: "Change Password",
                  icon: KeyRound,
                },
              ].map(({ id, label, icon: Icon }) =>
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
                  "button",
                  {
                    onClick: () => setTab(id),
                    className: `flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${tab === id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"}`,
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-4 w-4" }),
                      " ",
                      label,
                    ],
                  },
                  id,
                ),
              ),
            }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
              className: "mt-4 space-y-1 border-t border-border/50 pt-4",
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
                  href: "/",
                  className:
                    "flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
                      className: "h-4 w-4",
                    }),
                    " View site",
                  ],
                }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
                  onClick: signOut,
                  className:
                    "flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm text-muted-foreground hover:bg-destructive/10 hover:text-destructive",
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, { className: "h-4 w-4" }),
                    " Sign out",
                  ],
                }),
              ],
            }),
          ],
        }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
          className: "glass-strong flex-1 rounded-2xl p-6",
          children: [
            tab === "profile" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileForm, {}),
            tab === "work" &&
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WorkExperienceManager, {}),
            tab === "academics" &&
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AcademicsManager, {}),
            tab === "skills" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkillsManager, {}),
            tab === "categories" &&
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoriesManager, {}),
            tab === "projects" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectsManager, {}),
            tab === "password" &&
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChangePasswordForm, {}),
          ],
        }),
      ],
    }),
  });
}
//#endregion
export { AdminPage as component };
