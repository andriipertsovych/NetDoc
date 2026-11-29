import { filterRequests } from '../model/filterRequests.js'
import { useEffect, useRef, useState } from 'react'
import { Link, Outlet, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useRequests } from '../context/RequestsContext.jsx'
import { useRegistry } from '../context/RegistryContext.jsx'
import { exportCsv } from '../model/registry.js'
import { validateRequest } from '../model/requestRules.js'
import Section from '../components/ui/Section.jsx'
import AppButton from '../components/ui/AppButton.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
const blank = {documentId:'', subscriber:'', description:'', urgent:false}
function ReadExperiment(){
  const {items,service}=useRequests()
  const [id,setId]=useState(''),[text,setText]=useState('Виберіть запис для окремого читання.')
  useEffect(()=>{if(!id)return;let active=true;setText('Завантаження '+id+'…');service.getById(id,id===items[0]?.id?1600:200).then(record=>{if(active)setText(record.id+' — '+record.description)}).catch(e=>{if(active)setText(e.message)});return()=>{active=false}},[id,service,items])
  return <div className="summary"><h3>Дослід getById</h3><label htmlFor="read-id">Окреме читання (не змінює реєстр)</label><select id="read-id" value={id} onChange={e=>setId(e.target.value)}><option value="">Виберіть заявку</option>{items.map(r=><option key={r.id} value={r.id}>{r.id}</option>)}</select><p role="status">{id?text:'Виберіть заявку.'}</p><small>Перший запис читається повільніше. Швидка зміна вибору ігнорує стару відповідь.</small></div>
}
export function RequestsLayout() {
  const {notice,setNotice,status,error,reload,busy,sourceMode,failRead,failNext} = useRequests()
  return <><div className="actions"><Link to="/requests">Усі заявки</Link><Link to="/requests/new">Нова заявка</Link></div>{notice && <div className="notice" role="status">{notice} <button onClick={() => setNotice('')} type="button">Закрити</button></div>}<p>Джерело: {sourceMode==='mock'?'локальний асинхронний сервіс (localStorage)':'REST API'}</p>{status==='loading'?<div className="card" role="status">Завантаження заявок…</div>:status==='error'?<div className="card" role="alert"><p className="error">{error}</p><AppButton onClick={reload}>Повторити</AppButton></div>:<><Outlet/><details className="summary service-tools" open><summary>Перевірка сервісу (навчальний режим)</summary><div className="actions"><AppButton variant="secondary" disabled={busy} onClick={reload}>Оновити дані</AppButton>{sourceMode==='mock'&&<><AppButton variant="secondary" disabled={busy} onClick={failRead}>Імітувати помилку читання</AppButton>{[['create','створення'],['update','редагування'],['remove','видалення']].map(([method,label])=><AppButton key={method} variant="secondary" disabled={busy} onClick={()=>failNext(method)}>Імітувати помилку {label}</AppButton>)}</>}</div>{sourceMode==='mock'&&<ReadExperiment/>}</details></>}</>
}
function DeleteButton({id, after}) {
  const {remove,busy} = useRequests()
  return <AppButton variant="danger" disabled={busy} onClick={async()=>{if(window.confirm(`Видалити заявку ${id}?`) && await remove(id)) after?.()}}>Видалити</AppButton>
}
export function RequestsPage() {
  const {items} = useRequests()
  const [params,setParams] = useSearchParams()
  const q = params.get('q') || '', priority = params.get('priority') || '', sort = params.get('sort') || 'new'
  function set(key,value) {const next = new URLSearchParams(params); value ? next.set(key,value) : next.delete(key); setParams(next,{replace:key === 'q'})}
  const filtered = filterRequests(items, {q, priority, sort})
  return <Section title="Реєстр заявок"><div className="toolbar"><Link className="button" to="/requests/new">+ Створити заявку</Link><AppButton variant="secondary" onClick={()=>exportCsv("netdoc-requests.csv",[["ID","Документ","Абонент","Опис","Пріоритет"],...filtered.map(r=>[r.id,r.documentId,r.subscriber,r.description,r.urgent?"Термінова":"Звичайна"])])}>Експорт CSV</AppButton></div><div className="filters"><div className="field"><label htmlFor="rq">Пошук</label><input id="rq" value={q} onChange={e=>set('q',e.target.value)}/></div><div className="field"><label htmlFor="priority">Пріоритет</label><select id="priority" value={priority} onChange={e=>set('priority',e.target.value)}><option value="">Усі</option><option value="urgent">Термінові</option><option value="normal">Звичайні</option></select></div><div className="field"><label htmlFor="sort">Сортування</label><select id="sort" value={sort} onChange={e=>set('sort',e.target.value)}><option value="new">Нові спочатку</option><option value="old">Старі спочатку</option><option value="subscriber">За абонентом</option></select></div><AppButton variant="secondary" onClick={()=>setParams({})}>Скинути</AppButton></div><p>Знайдено: {filtered.length} із {items.length}</p>{!items.length ? <EmptyState>Заявок ще немає. <Link to="/requests/new">Створити заявку</Link></EmptyState> : !filtered.length ? <EmptyState>Немає збігів. Змініть фільтри.</EmptyState> : <div className="cards">{filtered.map(r=><article className="card" key={r.id}><h3 className="record-id">{r.id}</h3><p>Документ: {r.documentId}</p><p>Абонент: {r.subscriber}</p><p>{r.description}</p><p>{r.urgent?'Термінова':'Звичайна'}</p><div className="actions"><Link className="button secondary" to={`/requests/${r.id}`}>Переглянути</Link><Link className="button secondary" to={`/requests/${r.id}/edit`}>Редагувати</Link><DeleteButton id={r.id}/></div></article>)}</div>}</Section>
}
function Editor({initial=blank,id}) {
  const {documents}=useRegistry()
  const [draft,setDraft] = useState({...initial})
  const [submitted,setSubmitted] = useState(false)
  const [failure,setFailure] = useState('')
  const {save,busy} = useRequests()
  const submitting=useRef(false), active=useRef(false)
  useEffect(()=>{active.current=true;return()=>{active.current=false}},[])
  const navigate = useNavigate()
  const errors = submitted ? validateRequest(draft,documents).errors : {}
  function change(field,value) {setDraft(old=>({...old,[field]:value}));setFailure('')}
  async function submit(e) {e.preventDefault();if(submitting.current||busy)return;setSubmitted(true);setFailure('');submitting.current=true;try{const result=await save(draft,id);if(!active.current)return;if(result.ok)navigate(`/requests/${result.record.id}`);else if(result.message)setFailure(result.message)}finally{submitting.current=false}}
  function cancel() {if(busy)return;if(JSON.stringify(draft)===JSON.stringify(initial) || window.confirm('Вийти без збереження змін?')) navigate(id?`/requests/${id}`:'/requests')}
  function field(name,label,control) {return <div className="field"><label htmlFor={name}>{label}</label>{control}{errors[name] && <span className="error" id={`${name}-error`} role="alert">{errors[name]}</span>}</div>}
  const attrs = name => ({id:name,'aria-invalid':Boolean(errors[name]),'aria-describedby':errors[name]?`${name}-error`:undefined})
  return <div className="card"><form noValidate onSubmit={submit}><fieldset disabled={busy} style={{border:0,padding:0,margin:0,minWidth:0}}>{field('documentId','Документ',<select {...attrs('documentId')} value={draft.documentId} onChange={e=>change('documentId',e.target.value)}><option value="">Виберіть документ</option>{documents.map(d=><option key={d.id} value={d.id}>{d.id} — {d.title}</option>)}</select>)}{field('subscriber','Абонент',<input {...attrs('subscriber')} value={draft.subscriber} onChange={e=>change('subscriber',e.target.value)} placeholder="Наприклад, 002"/>)}{field('description','Опис заявки',<textarea {...attrs('description')} rows={4} value={draft.description} onChange={e=>change('description',e.target.value)}/>)}<small>10–300 символів; для термінової заявки — від 20.</small><label className="check"><input type="checkbox" checked={draft.urgent} onChange={e=>change('urgent',e.target.checked)}/> Термінова заявка</label>{failure && <p className="error" role="alert">{failure}</p>}<div className="actions"><AppButton type="submit" disabled={busy}>{busy?"Збереження…":"Зберегти заявку"}</AppButton><AppButton variant="secondary" disabled={busy} onClick={cancel}>Скасувати</AppButton></div></fieldset></form><div className="summary"><h3>Підсумок чернетки</h3><p>Документ: {draft.documentId || 'Не вибрано'}</p><p>Абонент: {draft.subscriber || 'Не вказано'}</p><p>{draft.description || 'Опис не вказано'}</p><p>{draft.urgent?'Термінова':'Звичайна'}</p></div></div>
}
export function NewRequest() {const {documents}=useRegistry();const [params]=useSearchParams();const doc=params.get('documentId')||'';return <Section title="Нова заявка"><Editor key={doc} initial={{...blank,documentId:documents.some(d=>d.id===doc)?doc:''}}/></Section>}
export function EditRequest() {const {id}=useParams();const {items}=useRequests();const r=items.find(r=>r.id===id);return <Section title={r?`Редагування ${id}`:'Заявку не знайдено'}>{r?<Editor key={id} id={id} initial={{documentId:r.documentId,subscriber:r.subscriber,description:r.description,urgent:r.urgent}}/>:<Link to="/requests">До реєстру</Link>}</Section>}
export function RequestDetails() {const {id}=useParams();const {items}=useRequests();const navigate=useNavigate();const r=items.find(r=>r.id===id);return <Section title={r?'Деталі заявки':'Заявку не знайдено'}>{r?<div className="card"><h3 className="record-id">{r.id}</h3><p>Документ: {r.documentId}</p><p>Абонент: {r.subscriber}</p><p>{r.description}</p><p>Пріоритет: {r.urgent?'Терміновий':'Звичайний'}</p><div className="actions"><Link className="button secondary" to={`/requests/${id}/edit`}>Редагувати</Link><DeleteButton id={id} after={()=>navigate('/requests')}/><Link to="/requests">До реєстру</Link></div></div>:<Link to="/requests">До реєстру</Link>}</Section>}
