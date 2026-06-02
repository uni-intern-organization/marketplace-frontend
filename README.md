# Платформа стажировок — Frontend

React + TypeScript + Vite + Tailwind CSS. В dev запросы к `/api` проксируются на `http://localhost:8080` (см. `vite.config.ts`).

## Запуск

```bash
npm install
npm run dev
```

Приложение откроется на `http://localhost:5173`.

## Переменные окружения

Скопируйте `.env.example` в `.env` и при необходимости поправьте порт.

- `VITE_API_URL` — необязательно. **Не задавайте** в локальной разработке (или оставьте пустым) — тогда работает Vite-proxy на `:8080`. Если указать `https://marketplace-backend-pien.onrender.com`, новые разделы (фриланс, хакатоны) **не заработают** — на Render старая сборка. После правки `.env` перезапустите `npm run dev`.

Проверка бэкенда: откройте в браузере `http://localhost:8080/health` (или ваш хост/порт). Если не открывается — API не запущен или другой порт.

Прокси в `vite.config.ts` (`/api`, `/health` → `localhost:8080`) используется только если запросы идут на тот же origin, что и dev-сервер; при полном URL в `VITE_API_URL` запросы идут напрямую (нужен CORS на бэкенде).

## Сборка

```bash
npm run build
```

Результат в папке `dist/`.

## Структура

- `src/api/` — клиент API (axios), эндпоинты
- `src/components/` — UI-компоненты, формы, карточки, layout
- `src/contexts/` — AuthContext
- `src/pages/` — страницы (auth, student, recruiter, shared)
- `src/types/` — TypeScript-типы по контракту бэкенда
- `src/utils/` — константы, хелперы

## Роли

- **Студент** — профиль, вакансии, рекомендации, отклики, приглашения
- **Рекрутер** — профиль компании, вакансии, кандидаты по вакансии, заявки

Авторизация: JWT в `localStorage` под ключом `marketplace_token`.
