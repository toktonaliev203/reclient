import { supabase } from "@/lib/supabase";

export async function getRevenue() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return 0;
  }

  const { data, error } =
    await supabase
      .from("orders")
      .select("amount")
      .eq("user_id", user.id);

  if (error) {
    console.error(error);
    return 0;
  }

  return (
    data?.reduce(
      (sum, order) =>
        sum + Number(order.amount),
      0
    ) ?? 0
  );
}

export async function getOrdersCount() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return 0;
  }

  const { count, error } =
    await supabase
      .from("orders")
      .select("*", {
        count: "exact",
        head: true,
      })
      .eq("user_id", user.id);

  if (error) {
    console.error(error);
    return 0;
  }

  return count ?? 0;
}

export async function getClientsCount() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return 0;
  }

  const { count, error } =
    await supabase
      .from("clients")
      .select("*", {
        count: "exact",
        head: true,
      })
      .eq("user_id", user.id);

  if (error) {
    console.error(error);
    return 0;
  }

  return count ?? 0;
}

export async function getAverageCheck() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return 0;
  }

  const { data, error } =
    await supabase
      .from("orders")
      .select("amount")
      .eq("user_id", user.id);

  if (error) {
    console.error(error);
    return 0;
  }

  if (!data?.length) {
    return 0;
  }

  const revenue =
    data.reduce(
      (sum, order) =>
        sum + Number(order.amount),
      0
    );

  return Math.round(
    revenue / data.length
  );
}