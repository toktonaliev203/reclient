"use client";

import ExportClientsButton from "../components/ExportClientsButton";
import ImportClientsButton from "../components/ImportClientsButton";

import { useEffect, useState } from "react";
import Link from "next/link";

import { Client } from "../types/client";

import {
  getClients,
  createClient,
  deleteClient as deleteClientFromDb,
} from "../services/clientService";

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] =
    useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = async () => {
    const data = await getClients();

    setClients(data);
    setIsLoaded(true);
  };

  const addClient = async () => {
    if (!name.trim() || !phone.trim())
      return;

    await createClient({
      name,
      phone,
    });

    await loadClients();

    setName("");
    setPhone("");
    setShowModal(false);
  };

  const deleteClient = async (
    id: number
  ) => {
    await deleteClientFromDb(id);

    await loadClients();
  };

  const filteredClients =
    clients.filter(
      (client) =>
        client.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        (client.phone || "").includes(
          search
        )
    );

  if (!isLoaded) {
    return null;
  }

  return (
    <main className="min-h-screen bg-[#FAFAF7] p-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-bold">
            👥 Клиенты
          </h1>

          <p className="text-gray-500 mt-2">
            Всего клиентов:{" "}
            {clients.length}
          </p>

          <div className="mt-4 flex gap-3 flex-wrap">
            <ImportClientsButton />
            <ExportClientsButton />
          </div>
        </div>

        <button
          onClick={() =>
            setShowModal(true)
          }
          className="bg-[#8FD3B6] text-white px-6 py-3 rounded-2xl hover:opacity-90 transition"
        >
          + Добавить клиента
        </button>
      </div>

      <div className="mt-6">
        <input
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
          placeholder="🔍 Поиск по имени или телефону..."
          className="w-full bg-white border border-gray-200 rounded-2xl p-4"
        />
      </div>

      <div className="mt-8 bg-white rounded-3xl border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100 text-left">
              <th className="p-5">
                Клиент
              </th>

              <th className="p-5">
                Телефон
              </th>

              <th className="p-5">
                Последний заказ
              </th>

              <th className="p-5">
                Следующее напоминание
              </th>

              <th className="p-5">
                Действия
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredClients.map(
              (client) => (
                <tr
                  key={client.id}
                  className="border-b border-gray-100"
                >
                  <td className="p-5">
                    <Link
                      href={`/clients/${client.id}`}
                      className="text-blue-600 hover:underline"
                    >
                      {client.name}
                    </Link>
                  </td>

                  <td className="p-5">
                    +{client.phone}
                  </td>

                  <td className="p-5">
                    {client.last_order ||
                      "-"}
                  </td>

                  <td className="p-5">
                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-xl">
                      {client.next_follow_up ||
                        "-"}
                    </span>
                  </td>

                  <td className="p-5">
                    <button
                      onClick={() =>
                        deleteClient(
                          client.id
                        )
                      }
                      className="bg-red-100 text-red-600 px-4 py-2 rounded-xl hover:bg-red-200 transition"
                    >
                      🗑 Удалить
                    </button>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>

        {filteredClients.length ===
          0 && (
          <div className="p-8 text-center text-gray-400">
            Клиенты не найдены
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center">
          <div className="bg-white p-8 rounded-3xl w-[450px] shadow-xl">
            <h2 className="text-2xl font-bold mb-6">
              Новый клиент
            </h2>

            <input
              value={name}
              onChange={(e) =>
                setName(
                  e.target.value
                )
              }
              placeholder="Имя клиента"
              className="w-full border border-gray-200 rounded-2xl p-3 mb-4"
            />

            <input
              value={phone}
              onChange={(e) =>
                setPhone(
                  e.target.value
                )
              }
              placeholder="Телефон"
              className="w-full border border-gray-200 rounded-2xl p-3 mb-6"
            />

            <div className="flex justify-end gap-3">
              <button
                onClick={() =>
                  setShowModal(false)
                }
                className="px-5 py-3 rounded-2xl border"
              >
                Отмена
              </button>

              <button
                onClick={addClient}
                className="bg-[#8FD3B6] text-white px-5 py-3 rounded-2xl"
              >
                Сохранить
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}