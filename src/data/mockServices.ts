import { Service } from "@/types";

export const mockServices: Service[] = [
  {
    id: 1,
    name: "Дополнительный багаж",
    description: "+20 кг сверх нормы провоза багажа",
    price: 2500,
    category: "багаж",
  },
  {
    id: 2,
    name: "Выбор места у окна",
    description: "Гарантированное место у иллюминатора",
    price: 800,
    category: "удобства",
  },
  {
    id: 3,
    name: "Премиум-питание",
    description: "Специальное меню от шеф-повара",
    price: 1500,
    category: "питание",
  },
  {
    id: 4,
    name: "Страхование путешествия",
    description: "Полное покрытие на время поездки",
    price: 3200,
    category: "страхование",
  },
  {
    id: 5,
    name: "Доступ в бизнес-зал",
    description: "Комфортный отдых в аэропорту",
    price: 1800,
    category: "удобства",
  },
  {
    id: 6,
    name: "Помощь с трансфером",
    description: "Встреча и проводы в аэропорту",
    price: 2800,
    category: "трансфер",
  },
  {
    id: 7,
    name: "Премиум Wi-Fi на борту",
    description: "Высокоскоростной интернет на весь полет",
    price: 1200,
    category: "интернет",
  },
  {
    id: 8,
    name: "Приоритетная посадка",
    description: "Выход на посадку в первой группе",
    price: 600,
    category: "удобства",
  },
];
