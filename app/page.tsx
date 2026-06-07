"use client";

import { useEffect, useState } from "react";

import RevenueCard from "./components/RevenueCard";
import DashboardStats from "./components/DashboardStats";

import { getBusinessType } from "./services/businessService";

export default function Home() {
  const [
    businessType,
    setBusinessType,
  ] = useState("🏢 Другое");

  useEffect(() => {
    loadBusiness();
  }, []);

  const loadBusiness =
    async () => {
      const type =
        await getBusinessType();

      setBusinessType(type);
    };

  const getTodayPlan = () => {
    switch (businessType) {
      case "🌷 Цветочный магазин":
        return [
          "🌷 Собрать букет для клиента",
          "🎁 Предложить акцию постоянным клиентам",
          "📱 Связаться с клиентами",
        ];

      case "🚗 Детейлинг":
        return [
          "🚗 Подготовить авто к выдаче",
          "🧼 Проверить запись на мойку",
          "⭐ Запросить отзыв клиента",
        ];

      case "💄 Салон красоты":
        return [
          "💄 Подтвердить запись клиентов",
          "📱 Напомнить о визите",
          "🎁 Предложить дополнительную услугу",
        ];

      default:
        return [
          "📋 Проверить задачи",
          "📞 Связаться с клиентами",
          "📈 Контролировать продажи",
        ];
    }
  };

  const todayPlan =
    getTodayPlan();

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#FAFAF7] to-[#F4F7F3]">
      <section className="p-8">

        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold">
              Доброе утро 👋
            </h2>

            <p className="text-gray-500 mt-2">
              {businessType}
            </p>
          </div>
        </div>

        <DashboardStats />

        <div className="mt-6">
          <RevenueCard />
        </div>

        <div className="mt-8 bg-gradient-to-r from-[#EAF7F0] to-[#F4F7FF] rounded-3xl p-8 border border-[#DDEFE5]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">
                Сегодня требуют внимания
              </p>

              <h3 className="text-3xl font-bold mt-2">
                Проверьте задачи и клиентов
              </h3>

              <p className="text-gray-600 mt-2">
                Все данные обновляются автоматически
              </p>
            </div>

            <a
              href="/followups"
              className="bg-[#8FD3B6] text-white px-6 py-4 rounded-2xl font-medium"
            >
              📱 Перейти к напоминаниям
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 mt-8">

          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">

            <h3 className="text-xl font-semibold mb-5">
              План на сегодня
            </h3>

            <div className="space-y-4">

              {todayPlan.map(
                (task, index) => (
                  <div
                    key={index}
                    className="bg-[#F8FAF8] p-4 rounded-2xl flex justify-between"
                  >
                    <span>
                      {task}
                    </span>

                    <span className="text-green-600">
                      Сегодня
                    </span>
                  </div>
                )
              )}

            </div>

          </div>

          <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">

            <h3 className="text-xl font-semibold mb-5">
              Быстрые действия
            </h3>

            <div className="space-y-4">

              <a
                href="/clients"
                className="block bg-[#EAF7F0] p-4 rounded-2xl"
              >
                👥 Клиенты
              </a>

              <a
                href="/tasks"
                className="block bg-[#FFFDF5] p-4 rounded-2xl"
              >
                ✅ Задачи
              </a>

              <a
                href="/followups"
                className="block bg-[#F4F5FF] p-4 rounded-2xl"
              >
                🔔 Напоминания
              </a>

            </div>

          </div>

        </div>

      </section>
    </main>
  );
}