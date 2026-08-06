import { t as supabase } from "./client-22bgQ9UQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/portfolio-5DpBF_pN.js
async function fetchProfile() {
	try {
		const { data, error } = await supabase.from("profile").select("*").limit(1).single();
		if (error) throw error;
		return data;
	} catch {
		throw new Error("Failed to load profile. Please check your connection.");
	}
}
async function fetchAcademics() {
	try {
		const { data, error } = await supabase.from("academics").select("*");
		if (error) throw error;
		return data ?? [];
	} catch {
		throw new Error("Failed to load education data. Please check your connection.");
	}
}
async function fetchSkills() {
	try {
		const { data, error } = await supabase.from("skills").select("*");
		if (error) throw error;
		return data ?? [];
	} catch {
		throw new Error("Failed to load skills. Please check your connection.");
	}
}
async function fetchProjects() {
	try {
		const { data, error } = await supabase.from("projects").select("*, category:categories(name)");
		if (error) throw error;
		return data ?? [];
	} catch {
		throw new Error("Failed to load projects. Please check your connection.");
	}
}
async function fetchCategories() {
	try {
		const { data, error } = await supabase.from("categories").select("*").order("name");
		if (error) throw error;
		return data ?? [];
	} catch {
		throw new Error("Failed to load categories. Please check your connection.");
	}
}
async function fetchWorkExperience() {
	try {
		const { data, error } = await supabase.from("work_experience").select("*");
		if (error) throw error;
		return data ?? [];
	} catch {
		throw new Error("Failed to load work experience. Please check your connection.");
	}
}
//#endregion
export { fetchSkills as a, fetchProjects as i, fetchCategories as n, fetchWorkExperience as o, fetchProfile as r, fetchAcademics as t };
