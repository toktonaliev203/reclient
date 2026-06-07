import { supabase } from "@/lib/supabase";

export async function getDashboardStats() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return {
      clientsCount: 0,
      tasksCount: 0,
      completedTasks: 0,
    };
  }

  const [
    clientsResult,
    tasksResult,
  ] = await Promise.all([
    supabase
      .from("clients")
      .select("id")
      .eq("user_id", user.id),

    supabase
      .from("tasks")
      .select("id,status")
      .eq("user_id", user.id),
  ]);

  const clients =
    clientsResult.data ?? [];

  const tasks =
    tasksResult.data ?? [];

  const completedTasks =
    tasks.filter(
      (task) =>
        task.status ===
        "Выполнена"
    ).length;

  return {
    clientsCount: clients.length,
    tasksCount: tasks.length,
    completedTasks,
  };
}