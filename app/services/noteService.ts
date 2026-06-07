import { supabase } from "@/lib/supabase";
import { Note } from "../types/note";

export async function getNotes(
  clientId: number
): Promise<Note[]> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return [];
  }

  const { data, error } =
    await supabase
      .from("notes")
      .select("*")
      .eq("client_id", clientId)
      .eq("user_id", user.id)
      .order("created_at", {
        ascending: false,
      });

  if (error) {
    console.error(
      "GET NOTES ERROR:",
      error
    );

    return [];
  }

  return (data ?? []) as Note[];
}

export async function createNote(
  clientId: number,
  text: string
) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error(
      "Пользователь не найден"
    );
  }

  const { data, error } =
    await supabase
      .from("notes")
      .insert([
        {
          client_id: clientId,
          text,
          user_id: user.id,
        },
      ])
      .select()
      .single();

  if (error) {
    console.error(
      "CREATE NOTE ERROR:",
      error
    );

    throw error;
  }

  return data;
}

export async function deleteNote(
  id: number
) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error(
      "Пользователь не найден"
    );
  }

  const { error } =
    await supabase
      .from("notes")
      .delete()
      .eq("id", id)
      .eq("user_id", user.id);

  if (error) {
    console.error(
      "DELETE NOTE ERROR:",
      error
    );

    throw error;
  }
}