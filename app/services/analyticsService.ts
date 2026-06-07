import { supabase } from "@/lib/supabase";

export async function getAnalytics() {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return null;
  }

  const [
    clientsResult,
    ordersResult,
  ] = await Promise.all([
    supabase
      .from("clients")
      .select("*")
      .eq("user_id", user.id),

    supabase
      .from("orders")
      .select("*")
      .eq("user_id", user.id),
  ]);

  const clients =
    clientsResult.data ?? [];

  const orders =
    ordersResult.data ?? [];

  const revenue =
    orders.reduce(
      (sum, order) =>
        sum + Number(order.amount),
      0
    );

  const averageCheck =
    orders.length > 0
      ? Math.round(
          revenue / orders.length
        )
      : 0;
const last30DaysRevenue =
  orders
    .filter((order) => {
      const orderDate =
        new Date(
          order.created_at
        );

      const diffDays =
        (Date.now() -
          orderDate.getTime()) /
        (1000 *
          60 *
          60 *
          24);

      return diffDays <= 30;
    })
    .reduce(
      (sum, order) =>
        sum + Number(order.amount),
      0
    );

const ordersLast30Days =
  orders.filter((order) => {
    const orderDate =
      new Date(
        order.created_at
      );

    const diffDays =
      (Date.now() -
        orderDate.getTime()) /
      (1000 *
        60 *
        60 *
        24);

    return diffDays <= 30;
  }).length;
return {
  clients,
  orders,
  revenue,
  averageCheck,
  last30DaysRevenue,
  ordersLast30Days,
};
}