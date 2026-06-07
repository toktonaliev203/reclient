"use client";

import { useEffect, useState } from "react";

import { getRevenue } from "../services/dashboardService";

export default function RevenueCard() {
  const [revenue, setRevenue] =
    useState(0);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadRevenue();
  }, []);

  const loadRevenue = async () => {
    try {
      const total =
        await getRevenue();

      setRevenue(total);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#F4F5FF] rounded-3xl p-6 border border-[#E5E7FF]">
      <p className="text-gray-600">
        Общая выручка
      </p>

      <h3 className="text-4xl font-bold mt-2">
        {loading
          ? "..."
          : `${revenue.toLocaleString()} сом`}
      </h3>
    </div>
  );
}