import type { Metadata } from "next";
import {
  Geist,
  Geist_Mono,
} from "next/font/google";

import Sidebar from "./components/Sidebar";
import AuthGuard from "./components/AuthGuard";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ReClient CRM",
  description:
    "CRM для повторных продаж",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ru"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body>

        <AuthGuard>

          <div className="flex min-h-screen">

            <Sidebar />

            <main className="flex-1 bg-[#FAFAF7]">
              {children}
            </main>

          </div>

        </AuthGuard>

      </body>
    </html>
  );
}