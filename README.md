# AgroVet Market

Учебный веб-маркетплейс ветеринарных товаров и услуг для сельскохозяйственных животных.

## Стек
- Frontend: React, TypeScript, Vite, React Router
- Backend: Node.js, Express, TypeScript
- База данных: SQLite (через sql.js, файл `backend/data/agrovet.sqlite`)

## Запуск в VS Code
Нужен установленный Node.js (рекомендуется актуальная LTS-версия).

1. Откройте папку проекта `product-catalog` в VS Code.
2. В первом терминале установите зависимости и запустите frontend:
   ```bash
   npm install
   npm run dev
   ```
3. Во втором терминале перейдите в backend, установите зависимости и запустите API:
   ```bash
   cd backend
   npm install
   npm run dev
   ```
4. Откройте адрес, который покажет Vite (обычно `http://localhost:5173`).

SQLite-файл создаётся автоматически при первом запуске backend. Начальные демонстрационные позиции также добавляются автоматически.

## Возможности
- отдельные страницы «Главная» и «Каталог»;
- просмотр карточки товара/услуги;
- поиск, фильтрация по категории и наличию;
- добавление новых позиций;
- изменение наличия и удаление;
- хранение данных в SQLite между перезапусками сервера.

## API
- `GET /api/products` — список (поддерживает `search`, `category`, `stock`)
- `GET /api/products/:id` — одна позиция
- `POST /api/products` — добавление
- `PATCH /api/products/:id` — изменение
- `DELETE /api/products/:id` — удаление
- `GET /api/products/stats` — статистика
