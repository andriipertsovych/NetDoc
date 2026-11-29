import { documents as seed } from '../data/documents.js'
export const DOCUMENT_KEY = 'netdoc.documents.v2'
export const SUBSCRIBER_KEY = 'netdoc.subscribers.v2'
export const TYPES = ['Договір', 'Заявка', 'Акт']
export const STATUSES = ['Чернетка', 'На розгляді', 'Підписано']
export const subscriberNumber = document => document.subscriber.replace(/^Абонент\s+/,'')
const subscribers = [
  {id:'001',name:'Абонент 001',plan:'Домашній 100',status:'Активний'},
  {id:'002',name:'Абонент 002',plan:'Домашній 500',status:'Активний'},
  {id:'003',name:'Абонент 003',plan:'Домашній 100',status:'Очікує підключення'}
]
function read(storage,key,initial) {
  const raw = storage?.getItem(key)
  const rows = raw == null ? initial : JSON.parse(raw)
  if (!Array.isArray(rows) || rows.some(r=>!r || typeof r.id!=='string') || new Set(rows.map(r=>r.id)).size!==rows.length) throw new Error('Некоректні локальні дані реєстру.')
  return rows.map(r=>({...r}))
}
export function readDocuments(storage=globalThis.localStorage) {
  const rows=read(storage,DOCUMENT_KEY,seed)
  if(rows.some(r=>!['title','type','subscriber','date','status'].every(k=>typeof r[k]==='string')||!TYPES.includes(r.type)||!STATUSES.includes(r.status)))throw new Error('Некоректні дані документів.')
  return rows
}
export function readSubscribers(storage=globalThis.localStorage) {
  const rows=read(storage,SUBSCRIBER_KEY,subscribers)
  if(rows.some(r=>!['name','plan','status'].every(k=>typeof r[k]==='string')))throw new Error('Некоректні дані абонентів.')
  return rows
}
export function validateDocument(draft, subscribers) {
  const value={title:draft.title.trim(),type:draft.type,subscriber:`Абонент ${draft.subscriber}`,date:draft.date,status:draft.status}
  const errors={}
  if(value.title.length<3||value.title.length>120) errors.title='Назва має містити 3–120 символів.'
  if(!TYPES.includes(value.type)) errors.type='Виберіть тип документа.'
  if(!subscribers.some(s=>s.id===draft.subscriber)) errors.subscriber='Виберіть абонента.'
  if(!/^\d{4}-\d{2}-\d{2}$/.test(value.date)||!Number.isFinite(Date.parse(value.date))||new Date(value.date).toISOString().slice(0,10)!==value.date) errors.date='Вкажіть коректну дату.'
  if(!STATUSES.includes(value.status)) errors.status='Виберіть статус.'
  return {ok:!Object.keys(errors).length,errors,value}
}
export function validateSubscriber(draft, items, editingId) {
  const value={id:draft.id.trim(),name:draft.name.trim(),plan:draft.plan.trim(),status:draft.status}
  const errors={}
  if(!/^\d{3,10}$/.test(value.id)) errors.id='Номер має містити 3–10 цифр.'
  else if(items.some(s=>s.id===value.id&&s.id!==editingId)) errors.id='Такий номер уже існує.'
  if(value.name.length<3||value.name.length>100) errors.name='Назва має містити 3–100 символів.'
  if(value.plan.length<2||value.plan.length>100) errors.plan='Вкажіть тариф (2–100 символів).'
  if(!['Активний','Очікує підключення','Призупинено'].includes(value.status)) errors.status='Виберіть статус.'
  return {ok:!Object.keys(errors).length,errors,value}
}
export function documentInUse(id, requests) {return requests.some(r=>r.documentId===id)}
export function subscriberInUse(id, documents, requests) {return documents.some(d=>subscriberNumber(d)===id)||requests.some(r=>r.subscriber===id)}
export function toCsv(rows) {
  return '\uFEFF'+rows.map(row=>row.map(cell=>{let value=String(cell??'');if(/^[\s]*[=+@-]/.test(value)||/^[\t\r\n]/.test(value)) value="'"+value;return '"'+value.replaceAll('"','""')+'"'}).join(';')).join('\r\n')
}
export function exportCsv(name,rows) {
  const url=URL.createObjectURL(new Blob([toCsv(rows)],{type:'text/csv;charset=utf-8'}))
  const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)
}
