# NetDoc — Л 1.1
Варіант 20. Веб-сайт документообігу інтернет-провайдера. План: [docs/project-plan.md](docs/project-plan.md).
Підготовлено в Linux, Node.js 22.16.0, npm 10.9.2, Git 2.47.3. Для локального запуску рекомендовано Node.js 24 LTS, Git і Docker Desktop (Windows) або Docker Engine (Linux).

## Запуск
```sh
npm install
npm run dev
npm run build
npm run preview
```
Dev: http://localhost:5173 ; preview: http://localhost:4173.
## Docker
```sh
docker compose up --build
docker compose down
```
Відкрити http://localhost:5173. Змінити назву в src/data/documents.js і перевірити оновлення. Том dependencies зберігає контейнерні пакети; порт 5173 передається хосту.
## Git
```sh
git status
git log --oneline
git branch --show-current
```
## Стан перевірки
Початковий код і локальна Git історія створені. npm install у середовищі підготовки не пройшов через недоступність реєстру пакетів; package-lock.json буде створено після успішного встановлення. Docker Engine відсутній. Запуск, build, preview та браузерні перевірки потрібно виконати локально. Після npm install додати package-lock.json до Git і зробити коміт. Після перевірки порожнього масиву повернути вихідні дані.
