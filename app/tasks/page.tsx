"use client";

import { useEffect, useState } from "react";

import {
  getTasks,
  createTask,
  updateTaskStatus,
  deleteTask,
} from "../services/taskService";

import { Task } from "../types/task";

export default function TasksPage() {
  const [tasks, setTasks] =
    useState<Task[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [showModal, setShowModal] =
    useState(false);

  const [taskTitle, setTaskTitle] =
    useState("");

  const [taskDate, setTaskDate] =
    useState("");

  const [priority, setPriority] =
    useState("Средний");

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const data =
        await getTasks();

      setTasks(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask =
    async () => {
      if (!taskTitle.trim()) return;

      try {
        await createTask({
          title: taskTitle,
          due_date: taskDate,
          priority,
        });

        setTaskTitle("");
        setTaskDate("");
        setPriority("Средний");

        setShowModal(false);

        await loadTasks();
      } catch (error) {
        console.error(error);

        alert(
          "Ошибка при создании задачи"
        );
      }
    };

  const toggleTask =
    async (task: Task) => {
      try {
        const newStatus =
          task.status ===
          "Выполнена"
            ? "Новая"
            : "Выполнена";

        await updateTaskStatus(
          task.id,
          newStatus
        );

        await loadTasks();
      } catch (error) {
        console.error(error);
      }
    };

  const removeTask =
    async (id: number) => {
      try {
        await deleteTask(id);

        await loadTasks();
      } catch (error) {
        console.error(error);
      }
    };

  if (loading) {
    return (
      <main className="p-8">
        Загрузка задач...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAFAF7] p-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold">
            ✅ Задачи
          </h1>

          <p className="text-gray-500 mt-2">
            Все задачи CRM
          </p>
        </div>

        <button
          onClick={() =>
            setShowModal(true)
          }
          className="bg-[#8FD3B6] text-white px-6 py-3 rounded-2xl"
        >
          + Новая задача
        </button>
      </div>

      <div className="mt-8 space-y-4">

        {tasks.length === 0 && (
          <div className="bg-white p-6 rounded-3xl">
            Пока нет задач
          </div>
        )}

        {tasks.map((task) => (
          <div
            key={task.id}
            className="bg-white p-6 rounded-3xl border"
          >
            <div className="flex justify-between items-center">

              <div>
                <h3
                  className={
                    task.status ===
                    "Выполнена"
                      ? "line-through text-gray-400 text-lg font-medium"
                      : "text-lg font-medium"
                  }
                >
                  {task.title}
                </h3>

                <div className="flex gap-3 mt-3 flex-wrap">

                  {task.due_date && (
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-xl text-sm">
                      📅 {task.due_date}
                    </span>
                  )}

                  <span
                    className={`px-3 py-1 rounded-xl text-sm ${
                      task.priority ===
                      "Высокий"
                        ? "bg-red-100 text-red-700"
                        : task.priority ===
                          "Средний"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {task.priority}
                  </span>

                  {task.client_name && (
                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-xl text-sm">
                      👤{" "}
                      {
                        task.client_name
                      }
                    </span>
                  )}

                </div>
              </div>

              <div className="flex gap-2">

                <button
                  onClick={() =>
                    toggleTask(
                      task
                    )
                  }
                  className={
                    task.status ===
                    "Выполнена"
                      ? "bg-green-100 text-green-700 px-4 py-2 rounded-xl"
                      : "bg-gray-100 px-4 py-2 rounded-xl"
                  }
                >
                  {task.status ===
                  "Выполнена"
                    ? "✓ Выполнена"
                    : "Отметить"}
                </button>

                <button
                  onClick={() =>
                    removeTask(
                      task.id
                    )
                  }
                  className="bg-red-100 text-red-600 px-4 py-2 rounded-xl"
                >
                  🗑
                </button>

              </div>

            </div>
          </div>
        ))}

      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center">

          <div className="bg-white p-8 rounded-3xl w-[500px]">

            <h2 className="text-2xl font-bold mb-6">
              Новая задача
            </h2>

            <input
              value={taskTitle}
              onChange={(e) =>
                setTaskTitle(
                  e.target.value
                )
              }
              placeholder="Название задачи"
              className="w-full border border-gray-200 rounded-2xl p-3 mb-4"
            />

            <input
              type="date"
              value={taskDate}
              onChange={(e) =>
                setTaskDate(
                  e.target.value
                )
              }
              className="w-full border border-gray-200 rounded-2xl p-3 mb-4"
            />

            <select
              value={priority}
              onChange={(e) =>
                setPriority(
                  e.target.value
                )
              }
              className="w-full border border-gray-200 rounded-2xl p-3 mb-6"
            >
              <option>
                Высокий
              </option>
              <option>
                Средний
              </option>
              <option>
                Низкий
              </option>
            </select>

            <div className="flex justify-end gap-3">

              <button
                onClick={() =>
                  setShowModal(false)
                }
                className="px-5 py-3 border rounded-2xl"
              >
                Отмена
              </button>

              <button
                onClick={
                  handleCreateTask
                }
                className="bg-[#8FD3B6] text-white px-5 py-3 rounded-2xl"
              >
                Создать
              </button>

            </div>

          </div>

        </div>
      )}
    </main>
  );
}