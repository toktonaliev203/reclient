"use client";

import { useEffect, useState } from "react";

import {
  getOrders,
  createOrder,
  deleteOrder,
} from "../services/orderService";

import { Order } from "../types/order";

type Props = {
  clientId: number;
};

export default function ClientOrders({
  clientId,
}: Props) {
  const [orders, setOrders] =
    useState<Order[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [showModal, setShowModal] =
    useState(false);

  const [amount, setAmount] =
    useState("");

  useEffect(() => {
    loadOrders();
  }, [clientId]);

  const loadOrders = async () => {
    try {
      const data =
        await getOrders(clientId);

      setOrders(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const addOrder = async () => {
    if (!amount.trim()) return;

    try {
      await createOrder(
        clientId,
        Number(amount)
      );

      setAmount("");
      setShowModal(false);

      await loadOrders();
    } catch (error) {
      console.error(error);

      alert(
        "Ошибка при создании заказа"
      );
    }
  };

  const removeOrder =
    async (id: number) => {
      try {
        await deleteOrder(id);

        await loadOrders();
      } catch (error) {
        console.error(error);

        alert(
          "Ошибка при удалении заказа"
        );
      }
    };

  const totalRevenue =
    orders.reduce(
      (sum, order) =>
        sum + Number(order.amount),
      0
    );

  if (loading) {
    return (
      <div className="mt-8 bg-white rounded-3xl p-8 border border-gray-100">
        Загрузка заказов...
      </div>
    );
  }

  return (
    <div className="mt-8 bg-white rounded-3xl p-8 border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">
          📦 Заказы клиента
        </h2>

        <button
          onClick={() =>
            setShowModal(true)
          }
          className="bg-[#8FD3B6] text-white px-5 py-3 rounded-2xl"
        >
          + Добавить заказ
        </button>
      </div>

      <div className="mb-6 bg-[#F8FAF8] p-5 rounded-2xl">
        <p className="text-gray-500">
          Общая выручка
        </p>

        <h3 className="text-3xl font-bold mt-2">
          {totalRevenue.toLocaleString()}
          {" "}сом
        </h3>
      </div>

      <div className="space-y-4">

        {orders.length === 0 && (
          <div className="text-gray-400">
            Пока нет заказов
          </div>
        )}

        {orders.map((order) => (
          <div
            key={order.id}
            className="border rounded-2xl p-4 flex justify-between items-center"
          >
            <div>
              <p className="font-semibold">
                Заказ на{" "}
                {Number(
                  order.amount
                ).toLocaleString()}
                {" "}сом
              </p>

              <p className="text-gray-500 text-sm mt-1">
                {new Date(
                  order.created_at
                ).toLocaleDateString()}
              </p>
            </div>

            <button
              onClick={() =>
                removeOrder(
                  order.id
                )
              }
              className="bg-red-100 text-red-600 px-3 py-2 rounded-xl"
            >
              🗑
            </button>
          </div>
        ))}

      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">

          <div className="bg-white p-8 rounded-3xl w-[450px]">

            <h2 className="text-2xl font-bold mb-6">
              Новый заказ
            </h2>

            <input
              type="number"
              value={amount}
              onChange={(e) =>
                setAmount(
                  e.target.value
                )
              }
              placeholder="Сумма заказа"
              className="w-full border border-gray-200 rounded-2xl p-3 mb-6"
            />

            <div className="flex justify-end gap-3">

              <button
                onClick={() =>
                  setShowModal(false)
                }
                className="px-5 py-3 border rounded-2xl"
              >
                Отмена
              </button>

              <button
                onClick={addOrder}
                className="bg-[#8FD3B6] text-white px-5 py-3 rounded-2xl"
              >
                Сохранить
              </button>

            </div>

          </div>

        </div>
      )}
    </div>
  );
}