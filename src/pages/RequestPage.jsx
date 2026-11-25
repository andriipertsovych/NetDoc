import { useState } from 'react'
import Section from '../components/ui/Section.jsx'
import FormField from '../components/ui/FormField.jsx'
import AppButton from '../components/ui/AppButton.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import { useSelection } from '../context/SelectionContext.jsx'
const initial = { subscriber: '', description: '', urgent: false }
export function Draft({ item, onCancel, initialDraft = initial }) {
  const [draft, setDraft] = useState(initialDraft)
  function change(field, value) { setDraft(previous => ({ ...previous, [field]: value })) }
  return <div className="card"><p>Пов'язаний документ: {item.title} <StatusBadge status={item.status}/></p><form onSubmit={e => e.preventDefault()}><FormField id="subscriber" label="Абонент"><input id="subscriber" value={draft.subscriber} onChange={e => change('subscriber', e.target.value)} placeholder="Номер абонента"/></FormField><FormField id="request-text" label="Опис заявки" hint="Чернетка не зберігається після перезавантаження."><textarea id="request-text" aria-describedby="request-text-hint" rows={3} value={draft.description} onChange={e => change('description', e.target.value)}/></FormField><label className="check"><input type="checkbox" checked={draft.urgent} onChange={e => change('urgent', e.target.checked)}/> Термінова заявка</label><div className="actions"><AppButton onClick={() => setDraft(initial)}>Очистити текст</AppButton><AppButton variant="secondary" onClick={onCancel}>Скасувати вибір</AppButton></div></form><div className="summary"><h3>Підсумок чернетки</h3><p>Документ: {item.id}</p><p>Абонент: {draft.subscriber || 'Не вказано'}</p><p>Опис: {draft.description || 'Не вказано'}</p><p>Пріоритет: {draft.urgent ? 'Терміновий' : 'Звичайний'}</p></div></div>
}
export default function RequestPage() {
  const { selected, select } = useSelection()
  return <Section id="request" title="Підготовка заявки">{selected ? <Draft key={selected.id} item={selected} onCancel={() => select('')}/> : <EmptyState>Виберіть документ у реєстрі, щоб підготувати заявку.</EmptyState>}</Section>
}
