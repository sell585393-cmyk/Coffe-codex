export type MenuCategory = "coffee" | "non-coffee" | "desserts" | "breakfast";

export const navLinks = [
  { id: "hero", label: "Главная" },
  { id: "menu", label: "Меню" },
  { id: "gallery", label: "Атмосфера" },
  { id: "booking", label: "Бронь" },
  { id: "contacts", label: "Контакты" }
];

export const menuItems = [
  {
    name: "Velvet Flat White",
    description: "Эфиопия + Бразилия, бархатная текстура, ноты какао и персика.",
    price: "390 ₽",
    category: "coffee" as const,
    badge: "bestseller"
  },
  {
    name: "Salted Caramel Latte",
    description: "Сезонный латте с домашней солёной карамелью и кремовой пенкой.",
    price: "450 ₽",
    category: "coffee" as const,
    badge: "seasonal"
  },
  {
    name: "Yuzu Tonic",
    description: "Игривый non-coffee микс юдзу, тоника и цитрусового cold brew.",
    price: "420 ₽",
    category: "non-coffee" as const,
    badge: "new"
  },
  {
    name: "Matcha Cloud",
    description: "Церемониальная матча, кокосовое молоко и лёгкий ванильный шлейф.",
    price: "430 ₽",
    category: "non-coffee" as const,
    badge: "new"
  },
  {
    name: "Basque Cheesecake",
    description: "Кремовый чизкейк с карамельной корочкой и морской солью.",
    price: "360 ₽",
    category: "desserts" as const,
    badge: "bestseller"
  },
  {
    name: "Pistachio Cruffin",
    description: "Слоёное тесто, фисташковый крем и хрустящие орехи.",
    price: "320 ₽",
    category: "desserts" as const,
    badge: "seasonal"
  },
  {
    name: "Nordic Breakfast",
    description: "Скрэмбл, тост на закваске, авокадо и лосось слабой соли.",
    price: "690 ₽",
    category: "breakfast" as const,
    badge: "bestseller"
  },
  {
    name: "Brioche French Toast",
    description: "Бриошь, крем англез, ягоды и эспрессо-сироп.",
    price: "580 ₽",
    category: "breakfast" as const,
    badge: "new"
  }
];

export const galleryImages = [
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1459755486867-b55449bb39ff?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80"
];

export const testimonials = [
  {
    name: "Алина Громова",
    avatar: "AG",
    text: "Тот редкий случай, когда интерьер, сервис и кофе на одном высоком уровне. Каждая встреча здесь как мини-отпуск.",
    rating: 5
  },
  {
    name: "Марк Ефимов",
    avatar: "ME",
    text: "Привёл команду на утреннюю стратегическую сессию — идеальная атмосфера, быстрый сервис и лучшая выпечка в районе.",
    rating: 5
  },
  {
    name: "Софья Латыпова",
    avatar: "SL",
    text: "Здесь хочется снимать контент: свет, фактуры, подача напитков. И вкус реально выше ожиданий.",
    rating: 5
  }
];

export const faqItems = [
  {
    question: "Нужно ли бронировать столик заранее?",
    answer: "В будни обычно можно найти место, но на вечер и выходные рекомендуем бронь за 1–2 дня."
  },
  {
    question: "Есть ли доставка и takeaway?",
    answer: "Да, можно заказать навынос в кофейне или через партнёрские сервисы доставки."
  },
  {
    question: "Кофейня pet-friendly?",
    answer: "Да, мы рады гостям с воспитанными питомцами. Для собак есть миска с водой."
  },
  {
    question: "Подходит ли пространство для работы?",
    answer: "Да, у нас стабильный Wi-Fi, много розеток и тихие зоны в дневные часы."
  },
  {
    question: "Проводите ли вы закрытые мероприятия?",
    answer: "Да, доступны приватные завтраки, камерные вечеринки и кофейный кейтеринг для брендов."
  }
];
