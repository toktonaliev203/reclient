"use client";

import { useEffect, useState } from "react";

type Client = {
  id: number;
  name: string;
};

type Order = {
  id: number;
  amount: number;
  date: string;
};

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

  const [bestClient, setBestClient] =
    useState("Нет данных");

  const [topClients, setTopClients] =
    useState<TopClient[]>([]);

  useEffect(() => {
    const clientsData =
      localStorage.getItem(
        "reclient-clients"
      );

    const clients: Client[] =
      clientsData
        ? JSON.parse(clientsData)
        : [];

    setClientsCount(clients.length);

    let totalRevenue = 0;
    let totalOrders = 0;

    let bestClientName = "";
    let bestClientRevenue = 0;

    const top: TopClient[] = [];

    clients.forEach((client) => {
      const ordersData =
        localStorage.getItem(
          `orders-${client.id}`
        );

      const orders: Order[] =
        ordersData
          ? JSON.parse(ordersData)
          : [];

      const clientRevenue =
        orders.reduce(
          (sum, order) =>
            sum + order.amount,
          0
        );

      top.push({
        name: client.name,
        revenue: clientRevenue,
      });

      totalRevenue += clientRevenue;
      totalOrders += orders.length;

      if (
        clientRevenue >
        bestClientRevenue
      ) {
        bestClientRevenue =
          clientRevenue;

        bestClientName =
          client.name;
      }
    });

    top.sort(
      (a, b) =>
        b.revenue - a.revenue
    );

    setTopClients(top.slice(0, 5));

    setRevenue(totalRevenue);

    setOrdersCount(totalOrders);

    setAverageCheck(
      totalOrders > 0
        ? Math.round(
            totalRevenue /
              totalOrders
          )
        : 0
    );

    setBestClient(
      bestClientName ||
        "Нет данных"
    );
  }, []);

  return (
    <main className="min-h-screen bg-[#FAFAF7] p-8">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold">
          📊 Аналитика
        </h1>

        <div className="grid grid-cols-4 gap-6 mt-8">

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
              (client, index) => (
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

      </div>
    </main>
  );
}