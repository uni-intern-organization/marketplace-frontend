# Платформа стажировок — Frontend

React + TypeScript + Vite + Tailwind CSS. Работает с бэкендом на `http://localhost:8081`.

## Запуск

```bash
npm install
npm run dev
```

Приложение откроется на `http://localhost:5173`.

## Переменные окружения

- `VITE_API_URL` — базовый URL API (по умолчанию `http://localhost:8081`). Можно оставить пустым, если в `vite.config.ts` настроен proxy на бэкенд.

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
