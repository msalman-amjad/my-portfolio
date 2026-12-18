import { supabase } from "@/integrations/supabase/client";

export type Profile = {
  id: string;
  full_name: string;
  title: string;
  bio: string;
  hero_intro?: string;
  cv_summary?: string;
  homepage_labels?: Partial<HomepageLabels>;
  roles: string | string[];
  email: string | null;
  phone: string | null;
  whatsapp: string | null;
  github_url: string | null;
  linkedin_url: string | null;
  cv_url: string | null;
  avatar_url: string | null;
  languages: { name: string; proficiency: string; percentage: number }[] | null;
};

export const defaultHeroIntro = "I build and deploy machine learning applications, including tools for customer segmentation and churn prediction.";
export const defaultCvSummary = "Software Engineering student at COMSATS Lahore with hands-on experience in machine learning and full-stack development. Built and deployed customer segmentation and churn prediction applications using Python, pandas, scikit-learn, FastAPI, and React. Developed web applications through internship and freelance projects.";

export const defaultHomepageLabels = {
  "brand": "MS.",
  "navHome": "Home",
  "navEducation": "Education",
  "navSkills": "Skills",
  "navExperience": "Experience",
  "navProjects": "Projects",
  "navContact": "Contact",
  "heroTagline": "Applied AI & full-stack development",
  "projectsButton": "Explore projects",
  "cvButton": "View CV",
  "aboutButton": "More about me",
  "portraitHint": "Drag to swing · Tap to flip",
  "assistantButton": "Ask about Salman"
};

export type HomepageLabels = typeof defaultHomepageLabels;

function parseHomepageLabels(value: unknown): HomepageLabels {
  const labels = { ...defaultHomepageLabels };
  if (!value || typeof value !== "object") return labels;
  const saved = value as Record<string, unknown>;
  for (const key of Object.keys(labels) as (keyof HomepageLabels)[]) {
    const label = saved[key];
    if (typeof label === "string" && label.trim()) labels[key] = label.trim().slice(0, 100);
  }
  return labels;
}

const profileCopyPrefix = "portfolio-copy:v1\n";

export function decodeProfileCopy(raw: string | null | undefined) {
  const bio = raw ?? "";
  if (bio.startsWith(profileCopyPrefix)) {
    try {
      const copy = JSON.parse(bio.slice(profileCopyPrefix.length));
      if (typeof copy.bio === "string" && typeof copy.hero_intro === "string" && typeof copy.cv_summary === "string") {
        return { bio: copy.bio as string, hero_intro: copy.hero_intro as string, cv_summary: copy.cv_summary as string, homepage_labels: parseHomepageLabels(copy.homepage_labels) };
      }
    } catch {
      // Plain-text bios from existing profiles are still supported.
    }
  }
  return { bio, hero_intro: defaultHeroIntro, cv_summary: defaultCvSummary, homepage_labels: parseHomepageLabels(undefined) };
}

export function encodeProfileCopy(profile: Partial<Profile>) {
  return profileCopyPrefix + JSON.stringify({
    bio: profile.bio ?? "",
    hero_intro: profile.hero_intro?.trim() || defaultHeroIntro,
    cv_summary: profile.cv_summary?.trim() || defaultCvSummary,
    homepage_labels: parseHomepageLabels(profile.homepage_labels),
  });
}

export type Academic = {
  id: string;
  degree: string;
  institution: string;
  start_date: string;
  end_date: string;
  is_ongoing?: boolean;
  score_type?: "CGPA" | "Grade" | null;
  cgpa: string | null;
  achievements: string | null;
  sort_order: number;
};

export type WorkExperience = {
  id: string;
  job_title: string;
  company: string;
  start_date: string;
  end_date: string;
  is_ongoing?: boolean;
  description: string | null;
  sort_order: number;
  is_featured_cv?: boolean;
  cv_description?: string | null;
};

export type Skill = {
  id: string;
  name: string;
  created_at?: string;
};

export type Category = {
  id: string;
  name: string;
  created_at?: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  cover_image: string | null;
  images: string[];
  project_images: string[];
  technologies: string[];
  live_url: string | null;
  github_url: string | null;
  video_url: string | null;
  linkedin_video_url: string | null;
  project_date: string | null;
  sort_order: number;
  category_id: string | null;
  category?: { name: string } | null;
  is_featured_cv?: boolean;
  cv_description?: string | null;
};

export async function fetchProfile(): Promise<Profile> {
  try {
    const { data, error } = await supabase
      .from("profile" as never)
      .select("*")
      .limit(1)
      .single();
    if (error) throw error;
    const profile = data as unknown as Profile;
    return { ...profile, ...decodeProfileCopy(profile.bio) };
  } catch (err: any) {
    return {
      full_name: `ERR: ${err.message || err}`,
      bio: "ERROR",
      title: "ERROR",
    } as unknown as Profile;
  }
}

export async function fetchAcademics(): Promise<Academic[]> {
  try {
    const { data, error } = await supabase.from("academics" as never).select("*");
    if (error) throw error;
    return (data as unknown as Academic[]) ?? [];
  } catch (err: any) {
    return [
      {
        id: "1",
        degree: `ERR: ${err.message || err}`,
        institution: "ERROR",
        start_date: "ERROR",
        end_date: "ERROR",
        sort_order: 0,
      } as unknown as Academic,
    ];
  }
}

export async function fetchSkills(): Promise<Skill[]> {
  try {
    const { data, error } = await supabase.from("skills" as never).select("*");
    if (error) throw error;
    return (data as unknown as Skill[]) ?? [];
  } catch (err: any) {
    return [{ id: "1", name: `ERR: ${err.message || err}` } as unknown as Skill];
  }
}

export async function fetchProjects(): Promise<Project[]> {
  try {
    const { data, error } = await supabase
      .from("projects" as never)
      .select("*, category:categories(name)");
    if (error) throw error;
    return (data as unknown as Project[]) ?? [];
  } catch (err: any) {
    return [
      {
        id: "1",
        title: `ERR: ${err.message || err}`,
        description: "ERROR",
        sort_order: 0,
      } as unknown as Project,
    ];
  }
}

export async function fetchCategories(): Promise<Category[]> {
  try {
    const { data, error } = await supabase
      .from("categories" as never)
      .select("*")
      .order("name");
    if (error) throw error;
    return (data as unknown as Category[]) ?? [];
  } catch (err: any) {
    return [{ id: "1", name: `ERR: ${err.message || err}` } as unknown as Category];
  }
}

export async function fetchWorkExperience(): Promise<WorkExperience[]> {
  try {
    const { data, error } = await supabase.from("work_experience" as never).select("*");
    if (error) throw error;
    return (data as unknown as WorkExperience[]) ?? [];
  } catch (err: any) {
    throw err;
  }
}
