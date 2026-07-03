# Meridian — Watch Store

Pet-проект интернет-магазина наручных часов. Монорепо из двух пакетов:

- `server/` — Express REST API, данные в памяти из JSON-файла (без БД).
- `client/` — React + Vite + React Router + Tailwind CSS + Framer Motion.

## Запуск

### 1. Backend (порт 4000)

```bash
cd server
npm install
npm run dev
```

### 2. Frontend (порт 5173)

```bash
cd client
npm install
npm run dev
```

Vite проксирует запросы `/api/*` на `http://localhost:4000`, поэтому оба сервера должны
быть запущены одновременно. Откройте `http://localhost:5173`.

## API

- `GET /api/products` — список товаров (query: `category`, `brand`, `movement`, `minPrice`, `maxPrice`)
- `GET /api/products/:id` — один товар
- `GET /api/categories` — список категорий
- `GET /api/cart?sessionId=...` — корзина по сессии
- `POST /api/cart` — сохранить корзину `{ sessionId, items }`

Корзина на фронтенде также сохраняется в `localStorage` через `CartContext`.

## Изображения товаров

`server/data/watches.json` ссылается на локальные файлы в `client/public/watches/`.
Это плейсхолдеры — см. `client/public/watches/README.md` (TODO) для деталей. Пока
файлов нет, интерфейс аккуратно скрывает битые `<img>` через `onError`.
