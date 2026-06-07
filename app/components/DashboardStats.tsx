"use client";

import { useEffect, useState } from "react";

import { getDashboardStats } from "../services/statsService";

export default function DashboardStats() {
  const [
    clientsCount,
    setClientsCount,
  ] = useState(0);

  const [
    tasksCount,
    setTasksCount,
  ] = useState(0);

  const [
    completedTasks,
    setCompletedTasks,
  ] = useState(0);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const stats =
        await getDashboardStats();

      setClientsCount(
        stats.clientsCount
      );

      setTasksCount(
        stats.tasksCount
      );

      setCompletedTasks(
        stats.completedTasks
      );
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-4 gap-6 mt-8">

      <div className="bg-[#EAF7F0] rounded-3xl p-6 border border-[#D7EFE2]">
        <p className="text-gray-600">
          Клиенты
        </p>

        <h3 className="text-5xl font-bold mt-2">
          {loading
            ? "..."
            : clientsCount}
        </h3>
      </div>

      <div className="bg-[#FFF3F1] rounded-3xl p-6 border border-[#FFE3DE]">
        <p className="text-gray-600">
          Задачи
        </p>

        <h3 className="text-5xl font-bold mt-2">
          {loading
            ? "..."
            : tasksCount}
        </h3>
      </div>

      <div className="bg-[#F4F5FF] rounded-3xl p-6 border border-[#E5E7FF]">
        <p className="text-gray-600">
          Выполнено
        </p>

        <h3 className="text-5xl font-bold mt-2">
          {loading
            ? "..."
            : completedTasks}
        </h3>
      </div>

      <div className="bg-[#FFFBEA] rounded-3xl p-6 border border-[#F7E8A0]">
        <p className="text-gray-600">
          Активность
        </p>

        <h3 className="text-5xl font-bold mt-2">
          {loading
            ? "..."
            : tasksCount > 0
            ? Math.round(
                (completedTasks /
                  tasksCount) *
                  100
              )
            : 0}
          %
        </h3>
      </div>

    </div>
  );
}