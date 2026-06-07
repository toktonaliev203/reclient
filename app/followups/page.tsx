"use client";

import { useEffect, useState } from "react";

import { Client } from "../types/client";
import { getClients } from "../services/clientService";

export default function FollowUpsPage() {
  const [clients, setClients] =
    useState<Client[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [filter, setFilter] =
    useState("all");

  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = async () => {
    try {
      const data =
        await getClients();

      setClients(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filteredClients =
    filter === "all"
      ? clients
      : clients.filter((client) =>
          (
            client.next_follow_up || ""
          )
            .toLowerCase()
            .includes(filter)
        );

  if (loading) {
    return (
      <main className="p-8">
        Загрузка...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAFAF7] p-8">

      <div className="max-w-6xl mx-auto">

        <h1 className="text-4xl font-bold">
          🔔 Follow-ups
        </h1>

        <p className="text-gray-500 mt-2">
          Клиенты для повторного контакта
        </p>

        <div className="flex gap-3 mt-6 mb-8">

          <button
            onClick={() =>
              setFilter("all")
            }
            className="bg-gray-200 px-4 py-2 rounded-xl"
          >
            Все
          </button>

          <button
            onClick={() =>
              setFilter("сегодня")
            }
            className="bg-red-100 text-red-700 px-4 py-2 rounded-xl"
          >
            Сегодня
          </button>

          <button
            onClick={() =>
              setFilter("14")
            }
            className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-xl"
          >
            Через 14 дней
          </button>

        </div>

        <div className="space-y-4">

          {filteredClients.map(
            (client) => (
              <div
                key={client.id}
                className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm"
              >
                <div className="flex items-center justify-between">

                  <div>

                    <div className="flex items-center gap-3">

                      <h3 className="font-semibold text-xl">
                        {client.name}
                      </h3>

                      <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-xl text-sm">
                        {client.next_follow_up ||
                          "Без даты"}
                      </span>

                    </div>

                    <p className="text-gray-500 mt-2">
                      Последний заказ:{" "}
                      {client.last_order ||
                        "-"}
                    </p>

                    <p className="mt-3 text-sm text-gray-600">
                      Здравствуйте,
                      {" "}
                      {client.name}
                      ! 👋 Спасибо,
                      что выбираете нас.
                    </p>

                  </div>

                  <a
                    href={`https://wa.me/${client.phone}?text=Здравствуйте, ${client.name}! Спасибо, что выбираете нас.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#25D366] text-white px-5 py-3 rounded-2xl hover:opacity-90"
                  >
                    WhatsApp
                  </a>

                </div>
              </div>
            )
          )}

          {filteredClients.length ===
            0 && (
            <div className="bg-white rounded-3xl p-8 text-center text-gray-400">
              Нет клиентов
            </div>
          )}

        </div>

      </div>

    </main>
  );
}