import { supabase } from "@/lib/supabase";

export async function getContactsByClient(
  clientId: number
) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return [];
  }

  const { data, error } =
    await supabase
      .from("contact_history")
      .select("*")
      .eq("client_id", clientId)
      .eq("user_id", user.id)
      .order("created_at", {
        ascending: false,
      });

  if (error) {
    console.error(error);
    return [];
  }

  return data ?? [];
}

export async function addContact(
  clientId: number,
  contactType: string,
  note: string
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
      .from("contact_history")
      .insert([
        {
          client_id: clientId,
          user_id: user.id,
          contact_type: contactType,
          note,
        },
      ]);

  if (error) {
    throw error;
  }
}