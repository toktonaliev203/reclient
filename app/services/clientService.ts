import { supabase } from "@/lib/supabase";
import { Client } from "../types/client";

export async function getClients(): Promise<Client[]> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return [];
  }

  const { data, error } = await supabase
    .from("clients")
    .select("*")
    .eq("user_id", user.id)
    .order("id", {
      ascending: false,
    });

  if (error) {
    console.error(
      "GET CLIENTS ERROR:",
      error
    );

    return [];
  }

  return (data ?? []) as Client[];
}

export async function getClientById(
  id: number
): Promise<Client | null> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const { data, error } = await supabase
    .from("clients")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (error) {
    console.error(
      "GET CLIENT ERROR:",
      error
    );

    return null;
  }

  return data as Client;
}

export async function createClient(client: {
  name: string;
  phone: string;
  last_order?: string;
  next_follow_up?: string;
}) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error(
      "Пользователь не найден"
    );
  }

  const { data, error } = await supabase
    .from("clients")
    .insert([
      {
        name: client.name,
        phone: client.phone,
        last_order:
          client.last_order ??
          "Новый клиент",
        next_follow_up:
          client.next_follow_up ??
          "Через 14 дней",
        user_id: user.id,
      },
    ])
    .select()
    .single();

  if (error) {
    console.error(
      "CREATE CLIENT ERROR:",
      error
    );

    throw error;
  }

  return data as Client;
}

export async function updateClient(
  id: number,
  client: {
    name: string;
    phone: string;
    last_order?: string | null;
    next_follow_up?: string | null;
  }
) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error(
      "Пользователь не найден"
    );
  }

  const { data, error } = await supabase
    .from("clients")
    .update({
      name: client.name,
      phone: client.phone,
      last_order: client.last_order,
      next_follow_up:
        client.next_follow_up,
    })
    .eq("id", id)
    .eq("user_id", user.id)
    .select()
    .single();

  if (error) {
    console.error(
      "UPDATE CLIENT ERROR:",
      error
    );

    throw error;
  }

  return data as Client;
}

export async function deleteClient(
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

  const { error } = await supabase
    .from("clients")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    console.error(
      "DELETE CLIENT ERROR:",
      error
    );

    throw error;
  }
}