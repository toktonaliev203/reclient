"use client";

import { useEffect, useState } from "react";

import EditClientButton from "./EditClientButton";
import AddTaskButton from "./AddTaskButton";
import ClientNotes from "./ClientNotes";
import ClientOrders from "./ClientOrders";

import { Client } from "../types/client";

import {
  getClientById,
} from "../services/clientService";

type Props = {
  clientId: number;
};

export default function ClientProfile({
  clientId,
}: Props) {
  const [client, setClient] =
    useState<Client | null>(null);

  useEffect(() => {
    loadClient();
  }, [clientId]);

  const loadClient = async () => {
    const data =
      await getClientById(
        clientId
      );

    setClient(data);
  };

  if (!client) {
    return (
      <main className="p-8">
        Загрузка клиента...
      </main>
    );
  }

  return (
    <>
      <h1 className="text-4xl font-bold">
        👤 {client.name}
      </h1>

      <div className="mt-8 bg-white rounded-3xl p-8 border border-gray-100">

        <div className="space-y-4">

          <p>
            <strong>
              Телефон:
            </strong>
            {" +"}
            {client.phone}
          </p>

          <div className="flex gap-3 mt-4 flex-wrap">

            <a
              href={`https://wa.me/${client.phone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 text-white px-5 py-3 rounded-2xl"
            >
              💬 WhatsApp
            </a>

            <a
              href={`tel:+${client.phone}`}
              className="bg-blue-500 text-white px-5 py-3 rounded-2xl"
            >
              📞 Позвонить
            </a>

            <EditClientButton
              clientId={client.id}
              currentName={client.name}
              currentPhone={client.phone}
              currentFollowUp={
                client.next_follow_up ||
                ""
              }
            />

          </div>

          <p>
            <strong>
              Последний заказ:
            </strong>{" "}
            {client.last_order ||
              "-"}
          </p>

          <p>
            <strong>
              Следующее напоминание:
            </strong>{" "}
            {client.next_follow_up ||
              "-"}
          </p>

        </div>

        <div className="mt-6">
          <AddTaskButton
            clientName={
              client.name
            }
          />
        </div>

      </div>

      <div className="mt-8 bg-white rounded-3xl p-8 border border-gray-100">
        <h2 className="text-2xl font-bold mb-6">
          📋 История клиента
        </h2>

        <div className="text-gray-500">
          История будет
          автоматически
          перенесена на
          Supabase на
          следующем этапе
        </div>
      </div>

      <ClientOrders
        clientId={client.id}
      />

      <ClientNotes
        clientId={client.id}
      />
    </>
  );
}