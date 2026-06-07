"use client";

import { useEffect, useState } from "react";

import {
  getProfile,
  saveProfile,
} from "../services/profileService";

export default function SettingsPage() {
  const [fullName, setFullName] =
    useState("");

  const [
    companyName,
    setCompanyName,
  ] = useState("");

  const [phone, setPhone] =
    useState("");

  const [
    businessType,
    setBusinessType,
  ] = useState("Другое");

  const [loading, setLoading] =
    useState(true);

  const [saving, setSaving] =
    useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const profile =
        await getProfile();

      if (profile) {
        setFullName(
          profile.full_name ?? ""
        );

        setCompanyName(
          profile.company_name ?? ""
        );

        setPhone(
          profile.phone ?? ""
        );

        setBusinessType(
          profile.business_type ??
            "Другое"
        );
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave =
    async () => {
      try {
        setSaving(true);

        await saveProfile({
          full_name: fullName,
          company_name:
            companyName,
          phone,
          business_type:
            businessType,
        });

        alert(
          "Профиль сохранен"
        );
      } catch (error) {
        console.error(error);

        alert(
          "Ошибка сохранения"
        );
      } finally {
        setSaving(false);
      }
    };

  if (loading) {
    return (
      <main className="p-8">
        Загрузка...
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FAFAF7] p-8">

      <div className="max-w-3xl mx-auto">

        <h1 className="text-4xl font-bold">
          ⚙️ Настройки
        </h1>

        <p className="text-gray-500 mt-2">
          Профиль владельца CRM
        </p>

        <div className="bg-white rounded-3xl p-8 mt-8 border border-gray-100">

          <div className="space-y-5">

            <div>
              <label className="block mb-2 font-medium">
                Имя владельца
              </label>

              <input
                value={fullName}
                onChange={(e) =>
                  setFullName(
                    e.target.value
                  )
                }
                className="w-full border border-gray-200 rounded-2xl p-3"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Название компании
              </label>

              <input
                value={companyName}
                onChange={(e) =>
                  setCompanyName(
                    e.target.value
                  )
                }
                className="w-full border border-gray-200 rounded-2xl p-3"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Телефон
              </label>

              <input
                value={phone}
                onChange={(e) =>
                  setPhone(
                    e.target.value
                  )
                }
                className="w-full border border-gray-200 rounded-2xl p-3"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">
                Тип бизнеса
              </label>

              <select
                value={businessType}
                onChange={(e) =>
                  setBusinessType(
                    e.target.value
                  )
                }
                className="w-full border border-gray-200 rounded-2xl p-3"
              >
                <option>
                  🌷 Цветочный магазин
                </option>

                <option>
                  🚗 Детейлинг
                </option>

                <option>
                  💄 Салон красоты
                </option>

                <option>
                  🏢 Другое
                </option>
              </select>
            </div>

            <button
              onClick={handleSave}
              disabled={saving}
              className="bg-[#8FD3B6] text-white px-6 py-3 rounded-2xl"
            >
              {saving
                ? "Сохранение..."
                : "Сохранить"}
            </button>

          </div>

        </div>

      </div>

    </main>
  );
}