export type Client = {
  id: number;
  name: string;
  phone: string;
  lastOrder: string;
  nextFollowUp: string;
};

export const clients: Client[] = [
  {
    id: 1,
    name: "Айгерим",
    phone: "996700123456",
    lastOrder: "30 дней назад",
    nextFollowUp: "Сегодня",
  },
  {
    id: 2,
    name: "Нурсултан",
    phone: "996555111222",
    lastOrder: "14 дней назад",
    nextFollowUp: "Через 3 дня",
  },
  {
    id: 3,
    name: "Азамат",
    phone: "996777888999",
    lastOrder: "45 дней назад",
    nextFollowUp: "Сегодня",
  },
];