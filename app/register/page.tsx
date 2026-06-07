"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { supabase } from "@/lib/supabase";

export default function RegisterPage() {
  const router = useRouter();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleRegister =
    async () => {
      try {
        setLoading(true);

        const { error } =
          await supabase.auth.signUp({
            email,
            password,
          });

        if (error) {
          alert(error.message);
          return;
        }

        alert(
          "Аккаунт создан"
        );

        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#FAFAF7]">

      <div className="bg-white p-10 rounded-3xl shadow-sm w-[400px]">

        <h1 className="text-3xl font-bold mb-6">
          Регистрация
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          className="w-full border rounded-2xl p-3 mb-4"
        />

        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          className="w-full border rounded-2xl p-3 mb-6"
        />

        <button
          onClick={
            handleRegister
          }
          disabled={loading}
          className="w-full bg-[#8FD3B6] text-white py-3 rounded-2xl"
        >
          {loading
            ? "Создание..."
            : "Создать аккаунт"}
        </button>

      </div>

    </main>
  );
}