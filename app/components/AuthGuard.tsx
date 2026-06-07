"use client";

import { useEffect, useState } from "react";
import {
  useRouter,
  usePathname,
} from "next/navigation";

import { supabase } from "@/lib/supabase";

export default function AuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  const pathname =
    usePathname();

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    checkUser();
  }, [pathname]);

  const checkUser = async () => {
    const publicRoutes = [
      "/login",
      "/register",
    ];

    if (
      publicRoutes.includes(
        pathname
      )
    ) {
      setLoading(false);
      return;
    }

    const {
      data: { session },
    } =
      await supabase.auth.getSession();

    if (!session) {
      router.replace("/login");
      return;
    }

    setLoading(false);
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        Проверка авторизации...
      </div>
    );
  }

  return <>{children}</>;
}