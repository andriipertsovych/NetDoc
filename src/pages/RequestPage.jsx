import Section from '../components/ui/Section.jsx'
import FormField from '../components/ui/FormField.jsx'
import AppButton from '../components/ui/AppButton.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
export default function RequestPage({ document }) {
  return <Section id="request" title="Підготовка заявки">{document ? <div className="card"><p>Пов'язаний документ: {document.title} <StatusBadge status={document.status}/></p><form onSubmit={event => event.preventDefault()}><FormField id="subscriber" label="Абонент"><input id="subscriber" defaultValue="" placeholder="Номер абонента"/></FormField><FormField id="request-text" label="Опис заявки" hint="На цьому етапі дані не зберігаються."><textarea id="request-text" aria-describedby="request-text-hint" rows={3}/></FormField><AppButton type="reset">Очистити текст</AppButton></form></div> : <EmptyState>Немає пов'язаного документа.</EmptyState>}</Section>
}
