# NetDoc — Л 1.2
Варіант 20. Веб-сайт документообігу інтернет-провайдера.
Середовище Windows: Node.js 24.22.3, npm 11.19.1, Git 2.56.1, Vite 6.3.5, Docker 29.9.3, Compose 5.7.1, WSL 3.0.5.0.
План: [docs/project-plan.md](docs/project-plan.md). Архітектура: [docs/component-architecture.md](docs/component-architecture.md).

## Запуск
```powershell
npm.cmd install
npm.cmd run dev
npm.cmd run build
npm.cmd run preview
```
Dev: http://localhost:5173; preview: http://localhost:4173.

## Docker
```powershell
docker compose up --build
docker compose down
```
Відкрити http://localhost:5173. Том dependencies зберігає контейнерні пакети; порт 5173 передано хосту.

## Стан
Л 1.1: підтверджено локальний запуск, збірку, Git і запуск Vite в Docker. Л 1.2: підготовлено компонентну структуру, макет заявки та спільні UI. Збірку й поведінку Л 1.2 потрібно перевірити на ПК. Наступний етап: стан і хуки. Форма поки не зберігає дані.

## Л 2.1
Пошук за назвою, номером, типом або абонентом; фільтр статусу; деталі окремої картки; вибір документа та керована чернетка з підсумком. Стан існує лише протягом сеансу сторінки. Нових залежностей немає. Запуск `npm run dev`, збірка `npm run build`.

## Л 2.2
Установити React Router: `npm install react-router-dom@7`.
Перевірити `/documents?q=монтаж`, `/documents/D-002`, `/requests/new?documentId=D-002`, `/requests/R-001/edit`, `/unknown`. Чернетки тимчасові. Версію пакета перевірити командою `npm ls react-router-dom`.

## Л 3.1
Локальний CRUD заявок, єдина валідація, повідомлення, фільтри URL. Перевірити порожню форму, правильне створення, редагування, скасування й підтвердження видалення. Дані відновлюються з початкового масиву після перезавантаження. Нові бібліотеки не потрібні. `npm.cmd run build`.
