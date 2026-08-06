import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/client-22bgQ9UQ.js
function createSupabaseClient() {
	const SUPABASE_URL = typeof process !== "undefined" ? process.env?.SUPABASE_URL : void 0;
	const SUPABASE_KEY = typeof process !== "undefined" ? process.env?.SUPABASE_ANON_KEY || process.env?.SUPABASE_PUBLISHABLE_KEY : void 0;
	try {
		return createClient(SUPABASE_URL, SUPABASE_KEY, { auth: {
			storage: typeof window !== "undefined" ? localStorage : void 0,
			persistSession: true,
			autoRefreshToken: true
		} });
	} catch (err) {
		console.error("[Supabase] createClient threw:", err);
		throw err;
	}
}
var _supabase;
var supabase = new Proxy({}, { get(_, prop, receiver) {
	if (!_supabase) _supabase = createSupabaseClient();
	return Reflect.get(_supabase, prop, receiver);
} });
//#endregion
export { supabase as t };
