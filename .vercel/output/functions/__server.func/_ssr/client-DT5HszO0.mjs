import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/client-DT5HszO0.js
function createSupabaseClient() {
	const SUPABASE_URL = "https://fpkwtudvgiwcojuykkmm.supabase.co";
	const SUPABASE_KEY = "sb_publishable_DER1A5oSTBty6LQwRfx6KQ_6A6-3R2H";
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
