"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { supabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);

      const { error } =
        await supabase.auth.signInWithPassword(
          {
            email,
            password,
          }
        );

      if (error) {
        alert(error.message);
        return;
      }

      router.push("/");
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#FAFAF7]">

      <div className="bg-white p-10 rounded-3xl shadow-sm w-[400px]">

        <h1 className="text-3xl font-bold mb-2">
          Вход
        </h1>

        <p className="text-gray-500 mb-6">
          Войдите в ReClient CRM
        </p>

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
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-[#8FD3B6] text-white py-3 rounded-2xl"
        >
          {loading
            ? "Вход..."
            : "Войти"}
        </button>

        <div className="mt-6 text-center">
          <p className="text-gray-500">
            Нет аккаунта?
          </p>

          <Link
            href="/register"
            className="text-[#8FD3B6] font-medium hover:underline"
          >
            Зарегистрироваться
          </Link>
        </div>

      </div>

    </main>
  );
}