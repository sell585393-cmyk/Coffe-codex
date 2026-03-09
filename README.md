# EMBER & BEAN — Premium Coffee Landing (Next.js)

Одностраничный premium landing page для кофейни в стиле modern editorial luxury.

## Стек
- Next.js 15 + React 19 + TypeScript
- Tailwind CSS
- Framer Motion
- Lucide Icons
- Google Fonts (Cormorant Garamond + Manrope)

## Что реализовано
- Cinematic hero + dual CTA
- Sticky header с активной секцией при скролле
- Storytelling-блок о бренде
- Фильтруемое меню (coffee/non-coffee/desserts/breakfast)
- Seasonal special блок
- Галерея с lightbox
- Benefits/иконки
- Testimonials
- Форма бронирования с UX-state и toast
- B2B / кейтеринг блок
- FAQ accordion
- Контакты + footer
- Back-to-top + mobile quick-action bar

## Быстрый старт
```bash
npm install
npm run dev
```
Откройте http://localhost:3000

## Production
```bash
npm run build
npm run start
```

## Замена изображений
Изображения вынесены в `data/content.ts` и hero/seasonal блоки в `app/page.tsx`.
Можно заменить URL на собственные ассеты или CMS-данные без рефакторинга UI.
