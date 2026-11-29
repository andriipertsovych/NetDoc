import { documents } from '../data/documents.js'
export function validateRequest(draft, catalog=documents) {
  const value = { documentId: draft.documentId, subscriber: draft.subscriber.trim(), description: draft.description.trim(), urgent: Boolean(draft.urgent) }
  const errors = {}
  if (!catalog.some(d => d.id === value.documentId)) errors.documentId = 'Виберіть документ.'
  if (!/^\d{3,10}$/.test(value.subscriber)) errors.subscriber = 'Введіть від 3 до 10 цифр.'
  if (value.description.length < 10 || value.description.length > 300) errors.description = 'Опис має містити від 10 до 300 символів.'
  else if (value.urgent && value.description.length < 20) errors.description = 'Для термінової заявки потрібен опис від 20 символів.'
  return { value, errors, ok: Object.keys(errors).length === 0 }
}
