"use client";

export default function ExportClientsButton() {
  const exportClients = () => {
    const savedClients =
      localStorage.getItem("reclient-clients");

    if (!savedClients) {
      alert("Нет клиентов для экспорта");
      return;
    }

    const clients = JSON.parse(savedClients);

    const headers = [
      "Имя",
      "Телефон",
      "Последний заказ",
      "Следующее напоминание",
    ];

    const rows = clients.map(
      (client: {
        name: string;
        phone: string;
        lastOrder: string;
        nextFollowUp: string;
      }) => [
        client.name,
        client.phone,
        client.lastOrder,
        client.nextFollowUp,
      ]
    );

    const csvContent = [
      headers.join(";"),
      ...rows.map((row: string[]) =>
        row.join(";")
      ),
    ].join("\n");

    const blob = new Blob(
      ["\uFEFF" + csvContent],
      {
        type: "text/csv;charset=utf-8;",
      }
    );

    const link =
      document.createElement("a");

    link.href =
      URL.createObjectURL(blob);

    link.download =
      "reclient-clients.csv";

    link.click();
  };

  return (
    <button
      onClick={exportClients}
      className="bg-blue-500 text-white px-5 py-3 rounded-2xl hover:bg-blue-600 transition"
    >
      ⬇ Скачать Excel
    </button>
  );
}