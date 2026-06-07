"use client";

import * as XLSX from "xlsx";

import { getClients } from "../services/clientService";

export default function ExportClientsButton() {
  const exportClients = async () => {
    try {
      const clients =
        await getClients();

      if (
        !clients ||
        clients.length === 0
      ) {
        alert(
          "Нет клиентов для экспорта"
        );

        return;
      }

      const data = clients.map(
        (client) => ({
          Имя: client.name,
          Телефон:
            client.phone,
          "Последний заказ":
            client.last_order ??
            "-",
          "Следующее напоминание":
            client.next_follow_up ??
            "-",
        })
      );

      const worksheet =
        XLSX.utils.json_to_sheet(
          data
        );

      const workbook =
        XLSX.utils.book_new();

      XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        "Клиенты"
      );

      XLSX.writeFile(
        workbook,
        "reclient-clients.xlsx"
      );
    } catch (error) {
      console.error(error);

      alert(
        "Ошибка экспорта"
      );
    }
  };

  return (
    <button
      onClick={exportClients}
      className="bg-blue-500 text-white px-5 py-3 rounded-2xl hover:bg-blue-600 transition"
    >
      📥 Экспорт Excel
    </button>
  );
}