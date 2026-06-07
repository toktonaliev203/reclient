"use client";

import { useEffect, useState } from "react";

import { Client } from "../types/client";
import { getFollowUps } from "../services/followupService";
import { getProfile } from "../services/profileService";
import { getWhatsappTemplate } from "../services/templateService";

export default function FollowUpsPage() {
  const [clients, setClients] =
    useState<Client[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [businessType, setBusinessType] =
    useState("🏢 Другое");

  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = async () => {
    try {
      const [clientsData, profile] =
        await Promise.all([
          getFollowUps(),
          getProfile(),
        ]);

      setClients(clientsData);

      if (profile?.business_type) {
        setBusinessType(
          profile.business_type
        );
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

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

        <div className="space-y-4 mt-8">

          {clients.map((client) => (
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

                  <p className="mt-3 text-sm text-gray-600 whitespace-pre-line">
                    {getWhatsappTemplate(
                      businessType,
                      client.name
                    )}
                  </p>

                </div>

                <a
                  href={`https://wa.me/${client.phone}?text=${encodeURIComponent(
                    getWhatsappTemplate(
                      businessType,
                      client.name
                    )
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#25D366] text-white px-5 py-3 rounded-2xl hover:opacity-90"
                >
                  WhatsApp
                </a>

              </div>
            </div>
          ))}

          {clients.length === 0 && (
            <div className="bg-white rounded-3xl p-8 text-center text-gray-400">
              Нет клиентов для повторного контакта
            </div>
          )}

        </div>

      </div>
    </main>
  );
}