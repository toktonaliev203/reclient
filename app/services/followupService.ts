import { supabase } from "@/lib/supabase";
import { Client } from "../types/client";

export async function getFollowUps(): Promise<
  Client[]
> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return [];
  }

  const [
    clientsResult,
    ordersResult,
    profileResult,
  ] = await Promise.all([
    supabase
      .from("clients")
      .select("*")
      .eq("user_id", user.id),

    supabase
      .from("orders")
      .select("*")
      .eq("user_id", user.id),

    supabase
      .from("profiles")
      .select("business_type")
      .eq("user_id", user.id)
      .maybeSingle(),
  ]);

  const clients =
    clientsResult.data ?? [];

  const orders =
    ordersResult.data ?? [];

  const businessType =
    profileResult.data
      ?.business_type ??
    "🏢 Другое";

  let followUpDays = 30;

  switch (businessType) {
    case "🌷 Цветочный магазин":
      followUpDays = 30;
      break;

    case "💄 Салон красоты":
      followUpDays = 45;
      break;

    case "🚗 Детейлинг":
      followUpDays = 60;
      break;

    default:
      followUpDays = 30;
  }

  const now = new Date();

  return clients.filter((client) => {
    const clientOrders =
      orders
        .filter(
          (order) =>
            order.client_id ===
            client.id
        )
        .sort(
          (a, b) =>
            new Date(
              b.created_at
            ).getTime() -
            new Date(
              a.created_at
            ).getTime()
        );

    if (
      clientOrders.length === 0
    ) {
      return false;
    }

    const lastOrder =
      new Date(
        clientOrders[0]
          .created_at
      );

    const diffDays =
      Math.floor(
        (
          now.getTime() -
          lastOrder.getTime()
        ) /
          (1000 *
            60 *
            60 *
            24)
      );

    return (
      diffDays >=
      followUpDays
    );
  });
}