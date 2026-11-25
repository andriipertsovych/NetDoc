import DocumentList from '../components/DocumentList.jsx'
import Section from '../components/ui/Section.jsx'
import AppButton from '../components/ui/AppButton.jsx'
import FormField from '../components/ui/FormField.jsx'
import { Link, useNavigate } from 'react-router-dom'
import { documents } from '../data/documents.js'
import { useDocumentFilters } from '../hooks/useDocumentFilters.js'
import { useSelection } from '../context/SelectionContext.jsx'
export function Catalog() {
  const navigate = useNavigate()
  const { query, setQuery, status, setStatus, filtered, reset } = useDocumentFilters(documents)
  const { selectedId, select } = useSelection()
  return <Section id="documents" title="Реєстр документів"><div className="filters"><FormField id="search" label="Пошук"><input id="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Назва або номер документа"/></FormField><FormField id="status" label="Статус"><select id="status" value={status} onChange={e => setStatus(e.target.value)}><option value="">Усі статуси</option>{['Підписано','На розгляді','Чернетка'].map(s => <option key={s}>{s}</option>)}</select></FormField><AppButton variant="secondary" onClick={reset}>Скинути фільтри</AppButton></div><p>Знайдено: {filtered.length}</p><DocumentList items={filtered} selectedId={selectedId} onSelect={id => { select(id); navigate(`/requests/new?documentId=${encodeURIComponent(id)}`) }}/></Section>
}
export default function HomePage() {
  return <><Section id="overview"><p className="eyebrow">Внутрішній документообіг</p><h1>Документи інтернет-провайдера</h1><p>Єдиний реєстр договорів, заявок та актів.</p><div className="stats"><div><b>{documents.length}</b> Документів</div><div><b>{documents.filter(d => d.status === 'Підписано').length}</b> Підписано</div><div><b>{documents.filter(d => d.status === 'На розгляді').length}</b> На розгляді</div></div></Section><div className="actions"><Link className="button" to="/documents">Перейти до документів</Link><Link className="button secondary" to="/requests">Переглянути заявки</Link></div><Section id="about" title="Про систему"><p>Інтерактивний реєстр. Заявки зберігаються через асинхронний сервіс; у локальному режимі дані доступні після оновлення.</p></Section></>
}
