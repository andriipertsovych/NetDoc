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
