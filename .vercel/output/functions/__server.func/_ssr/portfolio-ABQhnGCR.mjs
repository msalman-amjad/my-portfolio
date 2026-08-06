import { t as supabase } from "./client-B6nwnfqj.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/portfolio-ABQhnGCR.js
async function fetchProfile() {
  try {
    const { data, error } = await supabase.from("profile").select("*").limit(1).single();
    if (error) throw error;
    return data;
  } catch (err) {
    return {
      full_name: `ERR: ${err.message || err}`,
      bio: "ERROR",
      title: "ERROR",
    };
  }
}
async function fetchAcademics() {
  try {
    const { data, error } = await supabase.from("academics").select("*");
    if (error) throw error;
    return data ?? [];
  } catch (err) {
    return [
      {
        id: "1",
        degree: `ERR: ${err.message || err}`,
        institution: "ERROR",
        start_date: "ERROR",
        end_date: "ERROR",
        sort_order: 0,
      },
    ];
  }
}
async function fetchSkills() {
  try {
    const { data, error } = await supabase.from("skills").select("*");
    if (error) throw error;
    return data ?? [];
  } catch (err) {
    return [
      {
        id: "1",
        name: `ERR: ${err.message || err}`,
      },
    ];
  }
}
async function fetchProjects() {
  try {
    const { data, error } = await supabase.from("projects").select("*, category:categories(name)");
    if (error) throw error;
    return data ?? [];
  } catch (err) {
    return [
      {
        id: "1",
        title: `ERR: ${err.message || err}`,
        description: "ERROR",
        sort_order: 0,
      },
    ];
  }
}
async function fetchCategories() {
  try {
    const { data, error } = await supabase.from("categories").select("*").order("name");
    if (error) throw error;
    return data ?? [];
  } catch (err) {
    return [
      {
        id: "1",
        name: `ERR: ${err.message || err}`,
      },
    ];
  }
}
async function fetchWorkExperience() {
  try {
    const { data, error } = await supabase.from("work_experience").select("*");
    if (error) throw error;
    return data ?? [];
  } catch (err) {
    throw err;
  }
}
//#endregion
export {
  fetchSkills as a,
  fetchProjects as i,
  fetchCategories as n,
  fetchWorkExperience as o,
  fetchProfile as r,
  fetchAcademics as t,
};
