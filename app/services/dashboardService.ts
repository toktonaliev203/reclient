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
    console.error(
      "GET REVENUE ERROR:",
      error
    );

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