import { useState } from 'react'
import { Link, Outlet, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useRequests } from '../context/RequestsContext.jsx'
import { documents } from '../data/documents.js'
import { validateRequest } from '../model/requestRules.js'
import Section from '../components/ui/Section.jsx'
import AppButton from '../components/ui/AppButton.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
const blank = {documentId:'', subscriber:'', description:'', urgent:false}
export function RequestsLayout() {
  const {notice,setNotice} = useRequests()
  return <><div className="actions"><Link to="/requests">Усі заявки</Link><Link to="/requests/new">Нова заявка</Link></div>{notice && <div className="notice" role="status">{notice} <button onClick={() => setNotice('')} type="button">Закрити</button></div>}<Outlet/></>
}
function DeleteButton({id, after}) {
  const {remove} = useRequests()
  return <AppButton variant="danger" onClick={() => {if (window.confirm(`Видалити заявку ${id}?`) && remove(id)) after?.()}}>Видалити</AppButton>
}
export function RequestsPage() {
  const {items} = useRequests()
  const [params,setParams] = useSearchParams()
  const q = params.get('q') || '', priority = params.get('priority') || '', sort = params.get('sort') || 'new'
  function set(key,value) {const next = new URLSearchParams(params); value ? next.set(key,value) : next.delete(key); setParams(next,{replace:key === 'q'})}
  const filtered = items.filter(r => `${r.id} ${r.subscriber} ${r.description} ${r.documentId}`.toLowerCase().includes(q.trim().toLowerCase()) && (!priority || r.urgent === (priority === 'urgent')))
  if(sort === 'subscriber') filtered.sort((a,b) => a.subscriber.localeCompare(b.subscriber, 'uk', {numeric:true}))
  else if(sort === 'old') {} else filtered.reverse()
  return <Section title="Реєстр заявок"><div className="filters"><div className="field"><label htmlFor="rq">Пошук</label><input id="rq" value={q} onChange={e=>set('q',e.target.value)}/></div><div className="field"><label htmlFor="priority">Пріоритет</label><select id="priority" value={priority} onChange={e=>set('priority',e.target.value)}><option value="">Усі</option><option value="urgent">Термінові</option><option value="normal">Звичайні</option></select></div><div className="field"><label htmlFor="sort">Сортування</label><select id="sort" value={sort} onChange={e=>set('sort',e.target.value)}><option value="new">Нові спочатку</option><option value="old">Старі спочатку</option><option value="subscriber">За абонентом</option></select></div><AppButton variant="secondary" onClick={()=>setParams({})}>Скинути</AppButton></div><p>Знайдено: {filtered.length} із {items.length}</p>{!items.length ? <EmptyState>Заявок ще немає. <Link to="/requests/new">Створити заявку</Link></EmptyState> : !filtered.length ? <EmptyState>Немає збігів. Змініть фільтри.</EmptyState> : <div className="cards">{filtered.map(r=><article className="card" key={r.id}><h3 className="record-id">{r.id}</h3><p>Документ: {r.documentId}</p><p>Абонент: {r.subscriber}</p><p>{r.description}</p><p>{r.urgent?'Термінова':'Звичайна'}</p><div className="actions"><Link className="button secondary" to={`/requests/${r.id}`}>Переглянути</Link><Link className="button secondary" to={`/requests/${r.id}/edit`}>Редагувати</Link><DeleteButton id={r.id}/></div></article>)}</div>}</Section>
}
function Editor({initial=blank,id}) {
  const [draft,setDraft] = useState({...initial})
  const [submitted,setSubmitted] = useState(false)
  const [failure,setFailure] = useState('')
  const {save} = useRequests()
  const navigate = useNavigate()
  const errors = submitted ? validateRequest(draft).errors : {}
  function change(field,value) {setDraft(old=>({...old,[field]:value}));setFailure('')}
  function submit(e) {e.preventDefault();setSubmitted(true);const result=save(draft,id);if(result.ok) navigate(`/requests/${result.record.id}`);else if(result.message) setFailure(result.message)}
  function cancel() {if(JSON.stringify(draft)===JSON.stringify(initial) || window.confirm('Вийти без збереження змін?')) navigate(id?`/requests/${id}`:'/requests')}
  function field(name,label,control) {return <div className="field"><label htmlFor={name}>{label}</label>{control}{errors[name] && <span className="error" id={`${name}-error`} role="alert">{errors[name]}</span>}</div>}
  const attrs = name => ({id:name,'aria-invalid':Boolean(errors[name]),'aria-describedby':errors[name]?`${name}-error`:undefined})
  return <div className="card"><form noValidate onSubmit={submit}>{field('documentId','Документ',<select {...attrs('documentId')} value={draft.documentId} onChange={e=>change('documentId',e.target.value)}><option value="">Виберіть документ</option>{documents.map(d=><option key={d.id} value={d.id}>{d.id} — {d.title}</option>)}</select>)}{field('subscriber','Абонент',<input {...attrs('subscriber')} value={draft.subscriber} onChange={e=>change('subscriber',e.target.value)} placeholder="Наприклад, 002"/>)}{field('description','Опис заявки',<textarea {...attrs('description')} rows={4} value={draft.description} onChange={e=>change('description',e.target.value)}/>)}<small>10–300 символів; для термінової заявки — від 20.</small><label className="check"><input type="checkbox" checked={draft.urgent} onChange={e=>change('urgent',e.target.checked)}/> Термінова заявка</label>{failure && <p className="error" role="alert">{failure}</p>}<div className="actions"><AppButton type="submit">Зберегти заявку</AppButton><AppButton variant="secondary" onClick={cancel}>Скасувати</AppButton></div></form><div className="summary"><h3>Підсумок чернетки</h3><p>Документ: {draft.documentId || 'Не вибрано'}</p><p>Абонент: {draft.subscriber || 'Не вказано'}</p><p>{draft.description || 'Опис не вказано'}</p><p>{draft.urgent?'Термінова':'Звичайна'}</p></div></div>
}
export function NewRequest() {const [params]=useSearchParams();const doc=params.get('documentId')||'';return <Section title="Нова заявка"><Editor key={doc} initial={{...blank,documentId:documents.some(d=>d.id===doc)?doc:''}}/></Section>}
export function EditRequest() {const {id}=useParams();const {items}=useRequests();const r=items.find(r=>r.id===id);return <Section title={r?`Редагування ${id}`:'Заявку не знайдено'}>{r?<Editor key={id} id={id} initial={{documentId:r.documentId,subscriber:r.subscriber,description:r.description,urgent:r.urgent}}/>:<Link to="/requests">До реєстру</Link>}</Section>}
export function RequestDetails() {const {id}=useParams();const {items}=useRequests();const navigate=useNavigate();const r=items.find(r=>r.id===id);return <Section title={r?'Деталі заявки':'Заявку не знайдено'}>{r?<div className="card"><h3 className="record-id">{r.id}</h3><p>Документ: {r.documentId}</p><p>Абонент: {r.subscriber}</p><p>{r.description}</p><p>Пріоритет: {r.urgent?'Терміновий':'Звичайний'}</p><div className="actions"><Link className="button secondary" to={`/requests/${id}/edit`}>Редагувати</Link><DeleteButton id={id} after={()=>navigate('/requests')}/><Link to="/requests">До реєстру</Link></div></div>:<Link to="/requests">До реєстру</Link>}</Section>}
