# HODLeague 1v1 Demo

Мини-проект демо-режима 1v1 против ИИ:
- драфт 5 раундов (каждый раз выбор 1 карты из 5),
- лимит суммарного веса колоды `<= 28`,
- расстановка карт по позициям 1..5,
- автобой по позициям (победа = `1`, ничья = `0.5`, поражение = `0`).

Данные карт берутся из API:
- `https://back.hodleague.com/api/cards?rarity=common`

## Локальный запуск

```bash
npm install
npm run dev
```

Открыть: `http://localhost:3000`

## Проверка перед деплоем

```bash
npm run lint
npm run build
```

## Деплой на Vercel

1. Запушить репозиторий в GitHub/GitLab/Bitbucket.
2. В Vercel нажать **New Project** и выбрать репозиторий.
3. Framework Preset: `Next.js` (подставляется автоматически).
4. Build Command: `npm run build` (по умолчанию).
5. Output Directory: оставить по умолчанию.
6. Нажать **Deploy**.

## Технологии

- Next.js (App Router)
- TypeScript
- Tailwind CSS (через `globals.css`)
