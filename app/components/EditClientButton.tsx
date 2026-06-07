"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { updateClient } from "../services/clientService";

type Props = {
  clientId: number;
  currentName: string;
  currentPhone: string;
  currentFollowUp: string;
};

export default function EditClientButton({
  clientId,
  currentName,
  currentPhone,
  currentFollowUp,
}: Props) {
  const router = useRouter();

  const [showModal, setShowModal] =
    useState(false);

  const [saving, setSaving] =
    useState(false);

  const [name, setName] =
    useState(currentName);

  const [phone, setPhone] =
    useState(currentPhone);

  const [followUp, setFollowUp] =
    useState(currentFollowUp);

  const saveClient = async () => {
    try {
      setSaving(true);

      await updateClient(clientId, {
        name,
        phone,
        next_follow_up: followUp,
      });

      setShowModal(false);

      router.refresh();

      alert(
        "Клиент успешно обновлён"
      );
    } catch (error) {
      console.error(error);

      alert(
        "Ошибка при сохранении клиента"
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <button
        onClick={() =>
          setShowModal(true)
        }
        className="bg-orange-500 text-white px-5 py-3 rounded-2xl hover:bg-orange-600 transition"
      >
        ✏️ Редактировать
      </button>

      {showModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-3xl w-[500px] shadow-xl">

            <h2 className="text-2xl font-bold mb-6">
              Редактирование клиента
            </h2>

            <input
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              placeholder="Имя"
              className="w-full border border-gray-200 rounded-2xl p-3 mb-4"
            />

            <input
              value={phone}
              onChange={(e) =>
                setPhone(e.target.value)
              }
              placeholder="Телефон"
              className="w-full border border-gray-200 rounded-2xl p-3 mb-4"
            />

            <input
              value={followUp}
              onChange={(e) =>
                setFollowUp(
                  e.target.value
                )
              }
              placeholder="Следующее напоминание"
              className="w-full border border-gray-200 rounded-2xl p-3 mb-6"
            />

            <div className="flex justify-end gap-3">

              <button
                onClick={() =>
                  setShowModal(false)
                }
                disabled={saving}
                className="px-5 py-3 border rounded-2xl"
              >
                Отмена
              </button>

              <button
                onClick={saveClient}
                disabled={saving}
                className="bg-[#8FD3B6] text-white px-5 py-3 rounded-2xl"
              >
                {saving
                  ? "Сохранение..."
                  : "Сохранить"}
              </button>

            </div>

          </div>
        </div>
      )}
    </>
  );
}