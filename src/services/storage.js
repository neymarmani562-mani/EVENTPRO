import { supabase } from "./supabase";

// All data lives in one table "records" (see supabase.sql).
// Row Level Security makes sure each user only sees their own rows.

export const getAll = async (collection) => {
  const { data, error } = await supabase
    .from("records")
    .select("id, data")
    .eq("collection", collection)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data.map((r) => ({ ...r.data, id: r.id }));
};

export const addItem = async (collection, item) => {
  const { error } = await supabase.from("records").insert({ collection, data: item });
  if (error) throw error;
};

export const removeItem = async (id) => {
  const { error } = await supabase.from("records").delete().eq("id", id);
  if (error) throw error;
};
