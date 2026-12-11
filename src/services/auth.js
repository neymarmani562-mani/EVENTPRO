import { supabase } from "./supabase";

export const login = async ({ email, password }) => {
  const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
  if (error) throw error;
};

// returns true if logged in right away, false if the user must confirm email first
export const register = async ({ name, business, email, password }) => {
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
    options: { data: { name, business } },
  });
  if (error) throw error;
  return Boolean(data.session);
};

export const logout = () => supabase.auth.signOut();
