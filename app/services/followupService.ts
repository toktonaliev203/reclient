import { supabase } from "@/lib/supabase";
import { Client } from "../types/client";

export async function getFollowUps(): Promise<
  Client[]
> {
  const { data, error } =
    await supabase
      .from("clients")
      .select("*")
      .order("id", {
        ascending: false,
      });

  if (error) {
    console.error(error);

    return [];
  }

  return (data ?? []) as Client[];
}