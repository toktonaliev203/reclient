"use client";

import { useEffect, useState } from "react";

import {
  getContactsByClient,
  addContact,
} from "../services/contactHistoryService";

type Contact = {
  id: number;
  contact_type: string;
  note: string;
  created_at: string;
};

export default function ClientContactHistory({
  clientId,
}: {
  clientId: number;
}) {
  const [contacts, setContacts] =
    useState<Contact[]>([]);

  const [
    contactType,
    setContactType,
  ] = useState("WhatsApp");

  const [note, setNote] =
    useState("");

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    loadContacts();
  }, [clientId]);

  const loadContacts =
    async () => {
      try {
        const data =
          await getContactsByClient(
            clientId
          );

        setContacts(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

  const handleAdd =
    async () => {
      if (!note.trim()) return;

      try {
        await addContact(
          clientId,
          contactType,
          note
        );

        setNote("");

        await loadContacts();
      } catch (error) {
        console.error(error);

        alert(
          "Ошибка при сохранении"
        );
      }
    };

  if (loading) {
    return (
      <div className="mt-8 bg-white rounded-3xl p-8 border border-gray-100">
        Загрузка истории...
      </div>
    );
  }

  return (
    <div className="mt-8 bg-white rounded-3xl p-8 border border-gray-100">

      <h2 className="text-2xl font-bold mb-6">
        📞 История контактов
      </h2>

      <div className="flex gap-3 mb-4">

        <select
          value={contactType}
          onChange={(e) =>
            setContactType(
              e.target.value
            )
          }
          className="border border-gray-200 rounded-2xl p-3"
        >
          <option>
            WhatsApp
          </option>

          <option>
            Звонок
          </option>

          <option>
            Встреча
          </option>

        </select>

        <input
          value={note}
          onChange={(e) =>
            setNote(
              e.target.value
            )
          }
          placeholder="Комментарий..."
          className="flex-1 border border-gray-200 rounded-2xl p-3"
        />

        <button
          onClick={handleAdd}
          className="bg-[#8FD3B6] text-white px-5 rounded-2xl"
        >
          Добавить
        </button>

      </div>

      <div className="space-y-3">

        {contacts.length === 0 && (
          <p className="text-gray-400">
            История пока пуста
          </p>
        )}

        {contacts.map(
          (contact) => (
            <div
              key={contact.id}
              className="bg-[#F8FAF8] p-4 rounded-2xl"
            >
              <div className="flex justify-between">

                <strong>
                  {
                    contact.contact_type
                  }
                </strong>

                <span className="text-xs text-gray-400">
                  {new Date(
                    contact.created_at
                  ).toLocaleString()}
                </span>

              </div>

              <p className="mt-2">
                {contact.note}
              </p>

            </div>
          )
        )}

      </div>

    </div>
  );
}