# Компонентна архітектура NetDoc
App → AppLayout → HomePage → Section → DocumentList → DocumentCard → StatusBadge; HomePage → RequestPage → Section, StatusBadge, FormField, AppButton. DocumentList і RequestPage використовують EmptyState.

| Компонент | Props | Контракт |
|---|---|---|
| AppLayout | children | Вміст сторінки |
| Section | id, title, children | Унікальна адреса секції, необов'язковий заголовок, вміст |
| DocumentList | items | Масив документів, допускається порожній; ключ id |
| DocumentCard | document | Один коректний запис |
| StatusBadge | status | Рядок статусу, спільне відображення без зміни даних |
| RequestPage | document | Запис або undefined; порожній стан |
| FormField | id, label, hint, children | Унікальний id поля, пов'язаний label, необов'язкова підказка |
| AppButton | children, type, disabled | Текст, тип кнопки, стан доступності |
| EmptyState | children | Повідомлення про відсутність даних |

Статус повторно використовується в картці та макеті заявки. Section і FormField композиційно приймають children. AppLayout відокремлює навігацію від даних. CSS спільний. Форма є макетом, reset очищує поля, збереження ще не реалізоване.

## Лабораторна 2.1 — карта стану

| Стан | Власник | Початкове значення | Споживачі | Скидання |
|---|---|---|---|---|
| expanded | DocumentCard | false | Одна картка | Демонтаж картки або кнопка |
| query, status | useDocumentFilters у Catalog | порожні рядки | Поля фільтра, список | Скинути фільтри |
| selectedId | SelectionProvider | порожній рядок | Catalog, RequestPage, ефект заголовка | Скасувати вибір |
| draft | Draft | порожні поля, urgent=false | Форма, підсумок | Очистити або змінити документ |

Похідні значення: filtered, selected, статистика. Не зберігаються окремо. Контекст охоплює AppLayout і його гілки; Catalog передає callback select через DocumentList до DocumentCard. RequestPage читає той самий контекст. Draft має key обраного документа: зміна ідентифікатора створює нову чернетку; фільтрація та повторний вибір того самого документа її не скидають. Зміна поля копіює попередній об'єкт. Ефект синхронізує document.title і повертає попередній заголовок при очищенні, включно з циклом StrictMode. Власний хук відокремлює логіку фільтрації від JSX.

## Л 2.2 — маршрути
BrowserRouter > SelectionProvider > Routes > AppLayout (Outlet) > сторінки; RequestsLayout містить вкладений Outlet. NavLink позначає активний розділ. useParams читає ідентифікатор, useSearchParams є єдиним джерелом фільтрів. Для введення пошуку застосовується replace. Draft повторно використано в новій заявці та редакторі; ключ визначає час існування стану. Після виходу незбережений текст втрачається. Вибір із картки та деталей веде до нової заявки з documentId у URL.

## Л 3.1
RequestsProvider охоплює всі маршрути; items є єдиною поточною колекцією, notice переживає навігацію. save(draft,id) повертає {ok,record} або {ok:false,errors/message}; remove(id) повертає boolean. validateRequest нормалізує та перевіряє форму і контракт запису. Editor спільний для створення/редагування, володіє чернеткою та прапорцем submit; помилки обчислюються з актуальних значень. Параметри пошуку, пріоритету і сортування зберігаються в URL. Видалення має спільне підтвердження конкретного id. Збереження веде до деталей запису. Вихід кнопкою скасування з незбереженими змінами потребує підтвердження. Наступний етап — асинхронний сервіс.
