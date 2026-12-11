import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const configured = Boolean(url && key);

// placeholders keep the app from crashing when .env is missing
export const supabase = createClient(url || "http://localhost", key || "missing");
