"use server";

import { createSSRClient } from "@/utils/supabase/server";

export const getSupabase = async () => {
  return await createSSRClient();
};

export const getAllUserNotes = async () => {
  const supabase = await getSupabase();
  return await supabase
    .from("notes")
    .select("*")
    .order("created_at", { ascending: false });
};

// export const saveNote = async () => {
//     return await supabase
//           .from("notes")
//           .insert({ title, content, status })
//           .select()
// }

export const getNote = async (id: string) => {
  const supabase = await getSupabase();
  return await supabase.from("notes").select("*").eq("id", id);
};

export const getLoginUser = async () => {
  const supabase = await getSupabase();
  return await supabase.auth.getUser();
};
