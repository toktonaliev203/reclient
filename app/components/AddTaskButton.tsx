"use client";

import { useState } from "react";

import { createTask } from "../services/taskService";

type Props = {
  clientName: string;
};

export default function AddTaskButton({
  clientName,
}: Props) {
  const [loading, setLoading] =
    useState(false);

  const addTask = async () => {
    try {
      setLoading(true);

      await createTask({
        title: `📞 Связаться с ${clientName}`,
        priority: "Средний",
        client_name: clientName,
      });
    } catch (error) {
      console.error(error);

      alert(
        "Ошибка при создании задачи"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={addTask}
      disabled={loading}
      className="bg-purple-500 text-white px-5 py-3 rounded-2xl hover:bg-purple-600 transition disabled:opacity-50"
    >
      {loading
        ? "Создание..."
        : "➕ Создать задачу"}
    </button>
  );
}