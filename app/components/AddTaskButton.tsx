"use client";

import { createTask } from "../services/taskService";

type Props = {
  clientName: string;
};

export default function AddTaskButton({
  clientName,
}: Props) {
  const addTask = async () => {
    try {
      await createTask({
        title: `📞 Связаться с ${clientName}`,
        priority: "Средний",
        client_name: clientName,
      });

      alert("Задача создана");
    } catch (error) {
      console.error(error);

      alert(
        "Ошибка при создании задачи"
      );
    }
  };

  return (
    <button
      onClick={addTask}
      className="bg-purple-500 text-white px-5 py-3 rounded-2xl hover:bg-purple-600 transition"
    >
      ➕ Создать задачу
    </button>
  );
}