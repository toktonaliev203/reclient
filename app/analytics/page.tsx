"use client";

import { useEffect, useState } from "react";
import RevenueChart from "../components/RevenueChart";
import { getAnalytics } from "../services/analyticsService";

type TopClient = {
  name: string;
  revenue: number;
};

export default function AnalyticsPage() {
  const [clientsCount, setClientsCount] =
    useState(0);

  const [ordersCount, setOrdersCount] =
    useState(0);

  const [revenue, setRevenue] =
    useState(0);

  const [averageCheck, setAverageCheck] =
    useState(0);

  const [
    last30DaysRevenue,
    setLast30DaysRevenue,
  ] = useState(0);

  const [
    ordersLast30Days,
    setOrdersLast30Days,
  ] = useState(0);

  const [bestClient, setBestClient] =
    useState("Нет данных");

  const [topClients, setTopClients] =
    useState<TopClient[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics =
    async () => {
      try {
        const analytics =
          await getAnalytics();

        if (!analytics) return;

        const {
          clients,
          orders,
          revenue,
          averageCheck,
          last30DaysRevenue,
          ordersLast30Days,
        } = analytics;

        setClientsCount(
          clients.length
        );

        setOrdersCount(
          orders.length
        );

        setRevenue(revenue);

        setAverageCheck(
          averageCheck
        );

        setLast30DaysRevenue(
          last30DaysRevenue
        );

        setOrdersLast30Days(
          ordersLast30Days
        );

        const topMap =
          new Map<
            number,
            {
              name: string;
              revenue: number;
            }
          >();

        orders.forEach(
          (order) => {
            const client =
              clients.find(
                (c) =>
                  c.id ===
                  order.client_id
              );

            if (!client) return;

            const current =
              topMap.get(
                client.id
              ) ?? {
                name: client.name,
                revenue: 0,
              };

            current.revenue +=
              Number(
                order.amount
              );

            topMap.set(
              client.id,
              current
            );
          }
        );

        const sorted =
          Array.from(
            topMap.values()
          ).sort(
            (a, b) =>
              b.revenue -
              a.revenue
          );

        setTopClients(
          sorted.slice(0, 5)
        );

        setBestClient(
          sorted[0]?.name ??
            "Нет данных"
        );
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
      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold">
          📊 Аналитика
        </h1>

        <div className="grid grid-cols-3 gap-6 mt-8">

          <div className="bg-[#EAF7F0] rounded-3xl p-6">
            <p>Выручка</p>

            <h2 className="text-4xl font-bold mt-3">
              {revenue.toLocaleString()}
              {" "}сом
            </h2>
          </div>

          <div className="bg-[#FFF3F1] rounded-3xl p-6">
            <p>Клиенты</p>

            <h2 className="text-4xl font-bold mt-3">
              {clientsCount}
            </h2>
          </div>

          <div className="bg-[#F4F5FF] rounded-3xl p-6">
            <p>Заказы</p>

            <h2 className="text-4xl font-bold mt-3">
              {ordersCount}
            </h2>
          </div>

          <div className="bg-[#FFFBEA] rounded-3xl p-6">
            <p>Средний чек</p>

            <h2 className="text-4xl font-bold mt-3">
              {averageCheck.toLocaleString()}
              {" "}сом
            </h2>
          </div>

          <div className="bg-[#EAF7F0] rounded-3xl p-6">
            <p>Выручка за 30 дней</p>

            <h2 className="text-4xl font-bold mt-3">
              {last30DaysRevenue.toLocaleString()}
              {" "}сом
            </h2>
          </div>

          <div className="bg-[#F4F5FF] rounded-3xl p-6">
            <p>Заказы за 30 дней</p>

            <h2 className="text-4xl font-bold mt-3">
              {ordersLast30Days}
            </h2>
          </div>

        </div>

        <div className="mt-8 bg-white rounded-3xl p-8 border">

          <h2 className="text-2xl font-bold">
            🏆 Лучший клиент
          </h2>

          <p className="text-3xl font-bold mt-4">
            {bestClient}
          </p>

        </div>

        <div className="mt-8 bg-white rounded-3xl p-8 border">

          <h2 className="text-2xl font-bold mb-6">
            💎 ТОП клиентов
          </h2>

          <div className="space-y-4">

            {topClients.map(
              (
                client,
                index
              ) => (
                <div
                  key={client.name}
                  className="flex justify-between items-center border-b pb-3"
                >
                  <div>
                    #{index + 1}{" "}
                    {client.name}
                  </div>

                  <div className="font-bold">
                    {client.revenue.toLocaleString()}
                    {" "}сом
                  </div>
                </div>
              )
            )}

          </div>

        </div>

<RevenueChart />
      </div>
    </main>
  );
}