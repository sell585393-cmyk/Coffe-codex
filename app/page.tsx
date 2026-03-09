"use client";

import Image from "next/image";
import { FormEvent, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Bean,
  CakeSlice,
  ChevronDown,
  Clock3,
  Coffee,
  Dog,
  Leaf,
  MapPin,
  Phone,
  Star,
  Wifi,
  X
} from "lucide-react";
import { faqItems, galleryImages, menuItems, navLinks, testimonials, type MenuCategory } from "@/data/content";
import { MagneticButton, SectionTitle } from "@/components/ui";

const categoryLabels: Record<MenuCategory | "all", string> = {
  all: "Все",
  coffee: "Coffee",
  "non-coffee": "Non-coffee",
  desserts: "Desserts",
  breakfast: "Breakfast"
};

export default function Home() {
  const [activeSection, setActiveSection] = useState("hero");
  const [menuFilter, setMenuFilter] = useState<MenuCategory | "all">("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [toast, setToast] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [headerCompact, setHeaderCompact] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => entry.isIntersecting && setActiveSection(entry.target.id));
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );

    navLinks.forEach(({ id }) => {
      const element = document.getElementById(id);
      if (element) io.observe(element);
    });

    const onScroll = () => setHeaderCompact(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const filteredMenu = useMemo(
    () => (menuFilter === "all" ? menuItems : menuItems.filter((item) => item.category === menuFilter)),
    [menuFilter]
  );

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setSubmitting(false);
    setToast("Бронь отправлена — свяжемся в течение 10 минут ✨");
    event.currentTarget.reset();
  }

  return (
    <div className="relative overflow-x-clip">
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          headerCompact ? "border-b border-espresso/10 bg-crema/90 py-2 backdrop-blur-md" : "py-4"
        }`}
      >
        <div className="section-shell flex items-center justify-between">
          <a href="#hero" className="focus-ring font-heading text-2xl tracking-wide">EMBER & BEAN</a>
          <nav className="hidden items-center gap-6 md:flex" aria-label="Главная навигация">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`focus-ring text-sm transition ${
                  activeSection === link.id ? "text-caramel" : "text-espresso/75 hover:text-espresso"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
          <MagneticButton href="#booking" className="hidden bg-espresso text-crema md:inline-flex" ariaLabel="Забронировать столик">
            Забронировать
          </MagneticButton>
        </div>
      </header>

      <main>
        <section id="hero" className="relative min-h-screen pt-24">
          <Image
            src="https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=1800&q=80"
            alt="Атмосфера премиальной кофейни"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-graphite/70 via-graphite/45 to-graphite/50" />
          <div className="section-shell relative z-10 flex min-h-[84vh] flex-col justify-center gap-8 text-crema">
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="text-xs uppercase tracking-[0.3em] text-oat">
              Modern slow coffee house · Moscow
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="max-w-4xl font-heading text-5xl leading-[0.95] sm:text-7xl"
            >
              Утро начинается с вкуса, который хочется повторить.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="max-w-xl text-sm text-mist sm:text-lg"
            >
              Авторская обжарка, свежая выпечка и интерьер, в котором каждая деталь создана для красивых встреч, работы и slow moments.
            </motion.p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }} className="flex flex-wrap gap-3">
              <MagneticButton href="#menu" className="bg-crema text-espresso">Посмотреть меню</MagneticButton>
              <MagneticButton href="#booking" className="border border-crema/70 bg-crema/10 text-crema">Забронировать столик</MagneticButton>
            </motion.div>
            <div className="flex flex-wrap gap-3 pt-3 text-xs uppercase tracking-[0.2em] text-crema/90">
              {["Specialty coffee", "Fresh pastries daily", "Open from 8:00"].map((chip) => (
                <span key={chip} className="glass-panel rounded-full px-4 py-2">{chip}</span>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section-shell grid gap-10 py-20 lg:grid-cols-[1.2fr_1fr]">
          <SectionTitle
            eyebrow="Brand philosophy"
            title="Редакционный минимализм, тепло живого сервиса и идеальная чашка в каждом ритуале."
            text="EMBER & BEAN — это кофейня нового поколения: микролоты, деликатная обжарка, светлый интерьер и внимательная команда, которая помнит ваши вкусы."
          />
          <div className="rounded-3xl bg-white/70 p-8 shadow-soft">
            <p className="text-espresso/80">
              Мы работаем с фермерами напрямую, выпекаем на месте и создаём пространство, где можно провести раннюю встречу,
              тихий фокус-час или долгий воскресный бранч. Вкус, аромат и эстетика — на уровне лучших lifestyle брендов.
            </p>
          </div>
        </section>

        <section className="overflow-hidden border-y border-espresso/10 bg-espresso py-3 text-crema" aria-label="Спецпредложения">
          <motion.div
            animate={reduce ? undefined : { x: ["0%", "-50%"] }}
            transition={{ duration: 20, ease: "linear", repeat: Infinity }}
            className="flex min-w-max gap-8 whitespace-nowrap text-sm uppercase tracking-[0.22em]"
          >
            {new Array(2).fill(0).map((_, idx) => (
              <div className="flex gap-8" key={idx}>
                <span>Seasonal bundle: latte + pastry 650 ₽</span>
                <span>Brunch set till 14:00</span>
                <span>Corporate coffee bars available</span>
              </div>
            ))}
          </motion.div>
        </section>

        <section id="menu" className="section-shell py-20">
          <SectionTitle eyebrow="Menu" title="Популярные позиции" text="Сбалансированная карта вкусов для кофе, завтраков и десертов с wow-подачей." />
          <div className="mt-8 flex flex-wrap gap-2">
            {(Object.keys(categoryLabels) as Array<MenuCategory | "all">).map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setMenuFilter(category)}
                className={`focus-ring rounded-full px-4 py-2 text-sm transition ${
                  menuFilter === category ? "bg-espresso text-crema" : "bg-white text-espresso hover:bg-oat"
                }`}
              >
                {categoryLabels[category]}
              </button>
            ))}
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {filteredMenu.map((item, i) => (
              <motion.article
                key={item.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.05 }}
                className="group rounded-3xl border border-white/60 bg-white/80 p-5 shadow-soft"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full bg-oat px-3 py-1 text-xs uppercase tracking-[0.15em] text-caramel">{item.badge}</span>
                  <p className="font-semibold">{item.price}</p>
                </div>
                <h3 className="font-heading text-2xl">{item.name}</h3>
                <p className="mt-2 text-sm text-espresso/75">{item.description}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section-shell py-10">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-espresso to-[#3E3028] p-8 text-crema sm:p-12">
            <Image src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=80" alt="Сезонный латте" fill className="object-cover opacity-30" />
            <div className="relative z-10 max-w-2xl space-y-4">
              <p className="text-xs uppercase tracking-[0.25em] text-oat">Limited seasonal drop</p>
              <h3 className="font-heading text-4xl sm:text-5xl">Smoked Maple Latte + Pecan Tart</h3>
              <p className="text-mist">Тёплый кленовый сироп, лёгкая дымность и ореховый десерт — только до конца месяца.</p>
              <MagneticButton href="#booking" className="bg-crema text-espresso">Попробовать сегодня</MagneticButton>
            </div>
          </div>
        </section>

        <section id="gallery" className="section-shell py-20">
          <SectionTitle eyebrow="Atmosphere" title="Галерея настроения" text="Интерьер, свет и подача, которые так и просятся в Instagram и TikTok." />
          <div className="mt-10 columns-2 gap-4 space-y-4 md:columns-3">
            {galleryImages.map((src, i) => (
              <button key={src} className="focus-ring relative block w-full overflow-hidden rounded-2xl" onClick={() => setLightboxIndex(i)}>
                <Image src={src} alt={`Фото кофейни ${i + 1}`} width={500} height={700} className="h-auto w-full object-cover transition duration-500 hover:scale-105" />
              </button>
            ))}
          </div>
        </section>

        <section className="section-shell py-20">
          <SectionTitle eyebrow="Why choose us" title="Сервис, за который возвращаются" />
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Bean, title: "Specialty beans", text: "Микролоты и собственный roast profile." },
              { icon: CakeSlice, title: "Fresh bakery", text: "Выпечка и десерты из цеха каждое утро." },
              { icon: Wifi, title: "Cozy workspace", text: "Стабильный Wi-Fi и розетки у столов." },
              { icon: Dog, title: "Pet friendly", text: "Комфортно с питомцами и детьми." },
              { icon: Coffee, title: "Takeaway fast lane", text: "Отдельная стойка быстрого заказа." },
              { icon: Leaf, title: "Brunch all day", text: "Сезонное меню и healthy-позиции." }
            ].map((feature) => (
              <div key={feature.title} className="rounded-2xl bg-white/70 p-6 shadow-soft">
                <feature.icon className="h-6 w-6 text-caramel" />
                <h3 className="mt-4 font-heading text-2xl">{feature.title}</h3>
                <p className="mt-2 text-sm text-espresso/80">{feature.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-espresso py-20 text-crema">
          <div className="section-shell">
            <SectionTitle eyebrow="Testimonials" title="Говорят наши гости" text="Реальные впечатления, которые превращают первый визит в привычку." />
            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {testimonials.map((item) => (
                <motion.article
                  key={item.name}
                  whileHover={reduce ? undefined : { y: -4 }}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="grid h-11 w-11 place-items-center rounded-full bg-caramel/30">{item.avatar}</div>
                      <p className="font-medium">{item.name}</p>
                    </div>
                    <div className="flex gap-1" aria-label="Рейтинг 5 из 5">
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-caramel text-caramel" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-crema/85">“{item.text}”</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="booking" className="section-shell grid gap-8 py-20 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-4">
            <SectionTitle eyebrow="Reserve table" title="Забронируйте столик за 30 секунд" text="Идеально для утренних встреч, бранчей и камерных праздников." />
            <div className="grid grid-cols-3 gap-4 text-center">
              {[{ value: 12, label: "лет опыта" }, { value: 98, label: "довольных гостей" }, { value: 35, label: "посадочных мест" }].map((stat) => (
                <div key={stat.label} className="rounded-2xl bg-white/70 p-4 shadow-soft">
                  <p className="font-heading text-4xl text-caramel">{stat.value}+</p>
                  <p className="text-xs uppercase tracking-[0.16em] text-espresso/70">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <form onSubmit={onSubmit} className="space-y-4 rounded-3xl bg-white/80 p-6 shadow-soft">
            {["Имя", "Телефон"].map((label) => (
              <label key={label} className="block text-sm">
                <span className="mb-1 block">{label}</span>
                <input required className="focus-ring w-full rounded-xl border border-espresso/20 bg-white px-4 py-3" />
              </label>
            ))}
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="text-sm"><span className="mb-1 block">Дата</span><input required type="date" className="focus-ring w-full rounded-xl border border-espresso/20 bg-white px-4 py-3" /></label>
              <label className="text-sm"><span className="mb-1 block">Время</span><input required type="time" className="focus-ring w-full rounded-xl border border-espresso/20 bg-white px-4 py-3" /></label>
              <label className="text-sm"><span className="mb-1 block">Гостей</span><input required min={1} max={12} defaultValue={2} type="number" className="focus-ring w-full rounded-xl border border-espresso/20 bg-white px-4 py-3" /></label>
            </div>
            <button disabled={submitting} className="focus-ring w-full rounded-full bg-espresso px-6 py-3 font-semibold text-crema disabled:opacity-60">
              {submitting ? "Отправляем..." : "Подтвердить бронь"}
            </button>
          </form>
        </section>

        <section className="section-shell pb-20">
          <div className="rounded-[2rem] bg-gradient-to-r from-[#201A16] to-[#5A4335] p-8 text-crema sm:p-12">
            <h3 className="font-heading text-4xl">Кейтеринг и корпоративные заказы</h3>
            <p className="mt-3 max-w-2xl text-crema/85">Кофе-бар на мероприятиях, брендированные десерты и breakfast-box для офисов от 20 до 500 гостей.</p>
            <MagneticButton href="#contacts" className="mt-6 bg-crema text-espresso">Отправить заявку</MagneticButton>
          </div>
        </section>

        <section className="section-shell pb-20">
          <SectionTitle eyebrow="FAQ" title="Частые вопросы" />
          <div className="mt-8 space-y-3">
            {faqItems.map((item, i) => {
              const open = faqOpen === i;
              return (
                <div key={item.question} className="rounded-2xl border border-espresso/10 bg-white/70 px-5 py-4">
                  <button className="focus-ring flex w-full items-center justify-between text-left" onClick={() => setFaqOpen(open ? null : i)}>
                    <span className="font-medium">{item.question}</span>
                    <ChevronDown className={`h-4 w-4 transition ${open ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {open ? (
                      <motion.p
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden pt-2 text-sm text-espresso/80"
                      >
                        {item.answer}
                      </motion.p>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <footer id="contacts" className="bg-graphite py-12 text-crema">
        <div className="section-shell grid gap-8 md:grid-cols-2">
          <div>
            <p className="font-heading text-3xl">EMBER & BEAN</p>
            <p className="mt-2 max-w-md text-sm text-crema/75">Premium coffee house for rituals, meetings and stories worth sharing.</p>
          </div>
          <div className="grid gap-3 text-sm">
            <p className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Москва, Патриаршие пруды, Малая Бронная 18</p>
            <p className="flex items-center gap-2"><Clock3 className="h-4 w-4" /> Ежедневно 08:00 — 23:00</p>
            <p className="flex items-center gap-2"><Phone className="h-4 w-4" /> +7 (495) 900-12-21</p>
            <p>hello@emberbean.coffee · @emberbean.coffee</p>
          </div>
        </div>
      </footer>

      <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="focus-ring fixed bottom-24 right-4 z-40 rounded-full bg-espresso p-3 text-crema shadow-luxe" aria-label="Наверх">
        ↑
      </button>

      <div className="fixed inset-x-4 bottom-4 z-40 grid grid-cols-3 gap-2 rounded-2xl bg-graphite/90 p-2 text-center text-xs text-crema shadow-luxe md:hidden">
        <a className="focus-ring rounded-xl bg-white/10 px-3 py-2" href="#menu">Menu</a>
        <a className="focus-ring rounded-xl bg-caramel px-3 py-2 text-graphite" href="#booking">Book</a>
        <a className="focus-ring rounded-xl bg-white/10 px-3 py-2" href="tel:+74959001221">Call</a>
      </div>

      <AnimatePresence>
        {lightboxIndex !== null ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[60] grid place-items-center bg-graphite/80 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
          >
            <button className="focus-ring absolute right-4 top-4 rounded-full bg-white/20 p-2 text-crema" aria-label="Закрыть">
              <X className="h-4 w-4" />
            </button>
            <Image
              src={galleryImages[lightboxIndex]}
              alt="Превью"
              width={1100}
              height={750}
              className="max-h-[90vh] w-auto rounded-2xl object-contain"
            />
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {toast ? (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            className="fixed bottom-24 left-1/2 z-[70] w-[92%] max-w-md -translate-x-1/2 rounded-xl bg-espresso px-4 py-3 text-sm text-crema shadow-luxe"
          >
            {toast}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
