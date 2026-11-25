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
function Missing({ text, to }) { return <Section title={text}><Link to={to}>Повернутися до списку</Link></Section> }
export function NotFound() { return <Missing text="404 — Сторінку не знайдено" to="/"/> }
export function AboutPage() { return <Section title="Про систему"><p>NetDoc — навчальний реєстр документообігу інтернет-провайдера. Заявки можна створювати, редагувати й видаляти. У локальному режимі заявки зберігаються після перезавантаження в localStorage.</p></Section> }
