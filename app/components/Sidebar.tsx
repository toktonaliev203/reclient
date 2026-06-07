"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { supabase } from "@/lib/supabase";
import { getProfile } from "../services/profileService";

export default function Sidebar() {
  const router = useRouter();

  const [displayName, setDisplayName] =
    useState("Мой бизнес");

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const profile =
        await getProfile();

      if (!profile) return;

      setDisplayName(
        profile.company_name ||
          profile.full_name ||
          "Мой бизнес"
      );
    } catch (error) {
      console.error(error);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();

    router.push("/login");
    router.refresh();
  };

  return (
    <aside className="w-72 bg-white border-r border-gray-100 p-6 flex flex-col">

      <div>
        <h1 className="text-2xl font-bold text-[#8FD3B6]">
          🌿 ReClient CRM
        </h1>

        <nav className="mt-10 space-y-2">

          <Link
            href="/"
            className="block px-4 py-3 rounded-2xl hover:bg-[#EAF7F0]"
          >
            🏠 Сегодня
          </Link>

          <Link
            href="/clients"
            className="block px-4 py-3 rounded-2xl hover:bg-[#EAF7F0]"
          >
            👥 Клиенты
          </Link>

          <Link
            href="/followups"
            className="block px-4 py-3 rounded-2xl hover:bg-[#EAF7F0]"
          >
            🔔 Напоминания
          </Link>

          <Link
            href="/tasks"
            className="block px-4 py-3 rounded-2xl hover:bg-[#EAF7F0]"
          >
            ✅ Задачи
          </Link>
<Link
  href="/analytics"
  className="block px-4 py-3 rounded-2xl hover:bg-[#EAF7F0]"
>
  📊 Аналитика
</Link>
          <Link
            href="/settings"
            className="block px-4 py-3 rounded-2xl hover:bg-[#EAF7F0]"
          >
            ⚙️ Настройки
          </Link>

        </nav>
      </div>

      <div className="mt-auto">

        <div className="bg-[#EAF7F0] px-4 py-3 rounded-2xl mb-4 text-center font-medium">
          {displayName}
        </div>

        <button
          onClick={handleLogout}
          className="w-full bg-red-50 text-red-600 px-4 py-3 rounded-2xl hover:bg-red-100 transition"
        >
          🚪 Выйти
        </button>

      </div>

    </aside>
  );
}