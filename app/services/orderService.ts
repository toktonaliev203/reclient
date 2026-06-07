import { supabase } from "@/lib/supabase";
import { Order } from "../types/order";

export async function getOrders(
  clientId: number
): Promise<Order[]> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return [];
  }

  const { data, error } =
    await supabase
      .from("orders")
      .select("*")
      .eq("client_id", clientId)
      .eq("user_id", user.id)
      .order("created_at", {
        ascending: false,
      });

  if (error) {
    console.error(
      "GET ORDERS ERROR:",
      error
    );

    return [];
  }

  return (data ?? []) as Order[];
}

export async function createOrder(
  clientId: number,
  amount: number
) {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error(
      "Пользователь не найден"
    );
  }

  const result = await supabase
    .from("orders")
    .insert([
      {
        client_id: clientId,
        amount,
        user_id: user.id,
      },
    ])
    .select()
    .single();

  if (result.error) {
    console.error(
      "CREATE ORDER ERROR:",
      result.error
    );

    throw result.error;
  }

  return result.data;
}

export async function deleteOrder(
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
      .from("orders")
      .delete()
      .eq("id", id)
      .eq("user_id", user.id);

  if (error) {
    console.error(
      "DELETE ORDER ERROR:",
      error
    );

    throw error;
  }
}