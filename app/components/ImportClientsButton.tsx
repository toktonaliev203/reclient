"use client";

import { useState } from "react";
import * as XLSX from "xlsx";

type Client = {
  id: number;
  name: string;
  phone: string;
  lastOrder: string;
  nextFollowUp: string;
};

export default function ImportClientsButton() {
  const [showModal, setShowModal] =
    useState(false);

  const [excelData, setExcelData] =
    useState<any[]>([]);

  const [columns, setColumns] = useState<
    string[]
  >([]);

  const [mapping, setMapping] = useState({
    name: "",
    phone: "",
    lastOrder: "",
    nextFollowUp: "",
  });

  const autoDetectColumns = (
    columns: string[]
  ) => {
    const findColumn = (
      keywords: string[]
    ) =>
      columns.find((column) =>
        keywords.some((keyword) =>
          column
            .toLowerCase()
            .includes(keyword)
        )
      ) || "";

    return {
      name: findColumn([
        "имя",
        "фио",
        "клиент",
        "name",
      ]),

      phone: findColumn([
        "телефон",
        "номер",
        "phone",
        "mobile",
      ]),

      lastOrder: findColumn([
        "заказ",
        "покупка",
        "order",
      ]),

      nextFollowUp: findColumn([
        "напоминание",
        "follow",
        "связаться",
      ]),
    };
  };

  const handleFile = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = (e) => {
      const data = e.target?.result;

      const workbook = XLSX.read(data, {
        type: "binary",
      });

      const sheetName =
        workbook.SheetNames[0];

      const worksheet =
        workbook.Sheets[sheetName];

      const jsonData =
        XLSX.utils.sheet_to_json(
          worksheet
        );

      if (!jsonData.length) {
        alert("Файл пустой");
        return;
      }

      const detectedColumns =
        Object.keys(
          jsonData[0] as object
        );

      setColumns(detectedColumns);

      setMapping(
        autoDetectColumns(
          detectedColumns
        )
      );

      setExcelData(jsonData);

      setShowModal(true);
    };

    reader.readAsBinaryString(file);
  };

  const importClients = () => {
    const existingClients =
      localStorage.getItem(
        "reclient-clients"
      );

    const currentClients =
      existingClients
        ? JSON.parse(existingClients)
        : [];

    let importedCount = 0;
    let duplicateCount = 0;
    let emptyNameCount = 0;
    let emptyPhoneCount = 0;
    let invalidPhoneCount = 0;

    const importedClients: Client[] = [];

    excelData.forEach((row) => {
      const name = mapping.name
        ? String(
            row[mapping.name] || ""
          ).trim()
        : "";

      const rawPhone = mapping.phone
        ? String(
            row[mapping.phone] || ""
          ).trim()
        : "";

      if (!name) {
        emptyNameCount++;
        return;
      }

      if (!rawPhone) {
        emptyPhoneCount++;
        return;
      }

      const cleanedPhone =
        rawPhone.replace(/\D/g, "");

      if (cleanedPhone.length < 10) {
        invalidPhoneCount++;
        return;
      }

      const duplicate =
        currentClients.find(
          (client: Client) =>
            client.phone ===
            cleanedPhone
        );

      if (duplicate) {
        duplicateCount++;
        return;
      }

      importedClients.push({
        id:
          Date.now() +
          Math.random(),

        name,

        phone: cleanedPhone,

        lastOrder:
          mapping.lastOrder
            ? String(
                row[
                  mapping.lastOrder
                ] || ""
              )
            : "Новый клиент",

        nextFollowUp:
          mapping.nextFollowUp
            ? String(
                row[
                  mapping.nextFollowUp
                ] || ""
              )
            : "Через 14 дней",
      });

      importedCount++;
    });

    const mergedClients = [
      ...currentClients,
      ...importedClients,
    ];

    localStorage.setItem(
      "reclient-clients",
      JSON.stringify(mergedClients)
    );

    alert(`
Импорт завершён

Добавлено: ${importedCount}

Дубли: ${duplicateCount}

Без имени: ${emptyNameCount}

Без телефона: ${emptyPhoneCount}

Некорректный телефон: ${invalidPhoneCount}
`);

    setShowModal(false);

    window.location.reload();
  };

  return (
    <>
      <label className="bg-green-500 text-white px-5 py-3 rounded-2xl cursor-pointer hover:bg-green-600 transition">
        📥 Импорт Excel

        <input
          type="file"
          accept=".xlsx,.xls,.csv"
          onChange={handleFile}
          className="hidden"
        />
      </label>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-3xl w-[900px] max-h-[90vh] overflow-auto">

            <h2 className="text-2xl font-bold mb-6">
              Сопоставление колонок
            </h2>

            <div className="space-y-4">

              <FieldSelect
                label="Имя клиента"
                columns={columns}
                value={mapping.name}
                onChange={(value) =>
                  setMapping((prev) => ({
                    ...prev,
                    name: value,
                  }))
                }
              />

              <FieldSelect
                label="Телефон"
                columns={columns}
                value={mapping.phone}
                onChange={(value) =>
                  setMapping((prev) => ({
                    ...prev,
                    phone: value,
                  }))
                }
              />

              <FieldSelect
                label="Последний заказ"
                columns={columns}
                value={mapping.lastOrder}
                onChange={(value) =>
                  setMapping((prev) => ({
                    ...prev,
                    lastOrder: value,
                  }))
                }
              />

              <FieldSelect
                label="Напоминание"
                columns={columns}
                value={mapping.nextFollowUp}
                onChange={(value) =>
                  setMapping((prev) => ({
                    ...prev,
                    nextFollowUp: value,
                  }))
                }
              />

              <div className="mt-8">
                <h3 className="text-xl font-semibold mb-4">
                  👀 Предпросмотр данных
                </h3>

                <div className="mb-3 text-gray-500">
                  Найдено записей:
                  {" "}
                  {excelData.length}
                </div>

                <div className="border rounded-2xl overflow-auto max-h-[300px]">
                  <table className="w-full text-sm">

                    <thead>
                      <tr className="bg-gray-50">
                        {columns.map(
                          (column) => (
                            <th
                              key={column}
                              className="p-3 border-b text-left"
                            >
                              {column}
                            </th>
                          )
                        )}
                      </tr>
                    </thead>

                    <tbody>
                      {excelData
                        .slice(0, 10)
                        .map(
                          (
                            row,
                            index
                          ) => (
                            <tr key={index}>
                              {columns.map(
                                (
                                  column
                                ) => (
                                  <td
                                    key={
                                      column
                                    }
                                    className="p-3 border-b"
                                  >
                                    {String(
                                      row[
                                        column
                                      ] ?? ""
                                    )}
                                  </td>
                                )
                              )}
                            </tr>
                          )
                        )}
                    </tbody>

                  </table>
                </div>
              </div>

            </div>

            <div className="flex justify-end gap-3 mt-8">

              <button
                onClick={() =>
                  setShowModal(false)
                }
                className="px-5 py-3 border rounded-2xl"
              >
                Отмена
              </button>

              <button
                onClick={importClients}
                className="bg-green-500 text-white px-5 py-3 rounded-2xl"
              >
                Импортировать
              </button>

            </div>

          </div>
        </div>
      )}
    </>
  );
}

function FieldSelect({
  label,
  columns,
  value,
  onChange,
}: {
  label: string;
  columns: string[];
  value: string;
  onChange: (
    value: string
  ) => void;
}) {
  return (
    <div>
      <label className="block mb-2 font-medium">
        {label}
      </label>

      <select
        value={value}
        onChange={(e) =>
          onChange(
            e.target.value
          )
        }
        className="w-full border border-gray-200 rounded-2xl p-3"
      >
        <option value="">
          Не использовать
        </option>

        {columns.map((column) => (
          <option
            key={column}
            value={column}
          >
            {column}
          </option>
        ))}
      </select>
    </div>
  );
}