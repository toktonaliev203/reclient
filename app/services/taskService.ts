import { supabase } from "@/lib/supabase";
import { Task } from "../types/task";

export async function getTasks(): Promise<Task[]> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return [];
  }

  const { data, error } =
    await supabase
      .from("tasks")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", {
        ascending: false,
      });

  if (error) {
    console.error(
      "GET TASKS ERROR:",
      error
    );

    return [];
  }

  return (data ?? []) as Task[];
}

export async function createTask(
  task: {
    title: string;
    due_date?: string;
    priority?: string;
    client_name?: string;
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

  const { data, error } =
    await supabase
      .from("tasks")
      .insert([
        {
          title: task.title,
          due_date: task.due_date,
          priority:
            task.priority ??
            "Средний",
          client_name:
            task.client_name ??
            null,
          user_id: user.id,
        },
      ])
      .select()
      .single();

  if (error) {
    console.error(
      "CREATE TASK ERROR:",
      error
    );

    throw error;
  }

  return data;
}

export async function updateTaskStatus(
  id: number,
  status: string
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
      .from("tasks")
      .update({ status })
      .eq("id", id)
      .eq("user_id", user.id);

  if (error) {
    console.error(
      "UPDATE TASK ERROR:",
      error
    );

    throw error;
  }
}

export async function deleteTask(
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
      .from("tasks")
      .delete()
      .eq("id", id)
      .eq("user_id", user.id);

  if (error) {
    console.error(
      "DELETE TASK ERROR:",
      error
    );

    throw error;
  }
}