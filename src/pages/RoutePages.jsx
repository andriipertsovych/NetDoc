import { Link, Outlet, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Catalog } from './HomePage.jsx'
import { Draft } from './RequestPage.jsx'
import { documents } from '../data/documents.js'
import { requests } from '../data/requests.js'
import { useSelection } from '../context/SelectionContext.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import Section from '../components/ui/Section.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
export function CatalogPage() { return <Catalog/> }
export function DocumentDetails() {
  const { id } = useParams()
  const item = documents.find(d => d.id === id)
  const { select } = useSelection()
  const navigate = useNavigate()
  if (!item) return <Missing text="Документ не знайдено" to="/documents"/>
  return <Section title={item.title}><div className="card"><p>{item.id} · {item.type}</p><p>{item.subscriber}</p><p>Дата: {item.date}</p><StatusBadge status={item.status}/><div className="actions"><Link className="button secondary" to="/documents">До реєстру</Link><button className="button" onClick={() => {select(item.id); navigate(`/requests/new?documentId=${encodeURIComponent(item.id)}`)}}>Створити заявку</button></div></div></Section>
}
export function RequestsLayout() { return <><div className="actions"><Link to="/requests">Усі заявки</Link><Link to="/requests/new">Нова заявка</Link></div><Outlet/></> }
export function RequestsPage() {
  return <Section title="Реєстр заявок"><div className="cards">{requests.map(r => <article className="card" key={r.id}><h3>{r.id}</h3><p>Документ: {r.documentId}</p><p>Абонент: {r.subscriber}</p><p>{r.description}</p><Link className="button secondary" to={`/requests/${r.id}/edit`}>Редагувати</Link></article>)}</div></Section>
}
export function NewRequest() {
  const [params] = useSearchParams()
  const item = documents.find(d => d.id === params.get('documentId'))
  const navigate = useNavigate()
  const { select } = useSelection()
  return <Section title="Нова заявка">{item ? <Draft key={item.id} item={item} onCancel={() => {select(''); navigate('/documents')}}/> : <EmptyState>Виберіть наявний документ для заявки. <Link to="/documents">До реєстру документів</Link></EmptyState>}</Section>
}
export function EditRequest() {
  const { id } = useParams()
  const request = requests.find(r => r.id === id)
  const item = documents.find(d => d.id === request?.documentId)
  const navigate = useNavigate()
  if (!request || !item) return <Missing text="Заявку не знайдено" to="/requests"/>
  return <Section title={`Редагування ${id}`}><p>Зміни є тимчасовими та не зберігаються.</p><Draft key={id} item={item} initialDraft={{subscriber:request.subscriber,description:request.description,urgent:request.urgent}} onCancel={() => navigate('/requests')}/></Section>
}
function Missing({ text, to }) { return <Section title={text}><Link to={to}>Повернутися до списку</Link></Section> }
export function NotFound() { return <Missing text="404 — Сторінку не знайдено" to="/"/> }
export function AboutPage() { return <Section title="Про систему"><p>NetDoc — навчальний реєстр документообігу інтернет-провайдера. Заявки демонстраційні, чернетки не зберігаються.</p></Section> }
