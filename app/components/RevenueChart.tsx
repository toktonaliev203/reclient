"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

export default function RevenueChart() {
  const data = {
    labels: [
      "Янв",
      "Фев",
      "Мар",
      "Апр",
      "Май",
      "Июн",
    ],

    datasets: [
      {
        label: "Выручка",

        data: [
          12000,
          18000,
          22000,
          30000,
          27000,
          35000,
        ],
      },
    ],
  };

  return (
    <div className="bg-white rounded-3xl p-8 border mt-8">
      <h2 className="text-2xl font-bold mb-6">
        📈 Выручка по месяцам
      </h2>

      <Line data={data} />
    </div>
  );
}