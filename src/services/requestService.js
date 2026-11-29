import { requests as seed } from '../data/requests.js'
import { readDocuments } from '../model/registry.js'
import { validateRequest } from '../model/requestRules.js'

export const STORAGE_KEY = 'netdoc.requests.v1'
export class ServiceError extends Error {
  constructor(message, code='SERVICE') { super(message); this.name='ServiceError'; this.code=code }
}
const copy = value => JSON.parse(JSON.stringify(value))
function normalize(draft, catalog) {
  const result=validateRequest(draft,catalog)
  if(!result.ok) throw new ServiceError('Некоректні дані заявки.', 'VALIDATION')
  return result.value
}
function checkRecord(record,catalog) {
  if(!record || typeof record.id!=='string' || !record.id || typeof record.documentId!=='string' || typeof record.subscriber!=='string' || typeof record.description!=='string' || typeof record.urgent!=='boolean') throw new ServiceError('Некоректна відповідь джерела.', 'FORMAT')
  return {id:record.id,...normalize(record,catalog)}
}
function checkList(value,catalog) {
  if(!Array.isArray(value)) throw new ServiceError('Некоректний список заявок.', 'FORMAT')
  const rows=value.map(record=>checkRecord(record,catalog))
  if(new Set(rows.map(r=>r.id)).size!==rows.length) throw new ServiceError('Повторювані ідентифікатори.', 'FORMAT')
  return rows
}
export function createMockService({storage=globalThis.localStorage, delay=650}={}) {
  let failures=new Set()
  async function wait(method,ms=delay) {
    await new Promise(resolve=>setTimeout(resolve,ms))
    if(failures.delete(method)) throw new ServiceError('Імітована помилка сервісу. Спробуйте повторити.', 'MOCK_FAILURE')
  }
  function read() {
    try {const saved=storage.getItem(STORAGE_KEY); return saved===null ? copy(seed) : checkList(JSON.parse(saved),readDocuments(storage))}
    catch(error) {throw new ServiceError('Не вдалося прочитати локальні дані: '+error.message, 'STORAGE')}
  }
  function write(rows) {
    try {storage.setItem(STORAGE_KEY,JSON.stringify(rows))}
    catch(error) {throw new ServiceError('Не вдалося зберегти локальні дані: '+error.message, 'STORAGE')}
  }
  return {
    failNext(method) {failures.add(method)},
    async getAll() {await wait('getAll'); return read()},
    async getById(id, ms=delay) {await wait('getById',ms); const item=read().find(r=>r.id===id); if(!item) throw new ServiceError('Заявку не знайдено.','NOT_FOUND'); return item},
    async create(draft) {await wait('create');const record={...normalize(draft,readDocuments(storage)),id:`R-${crypto.randomUUID()}`};write([...read(),record]);return record},
    async update(id,draft) {await wait('update');const rows=read();if(!rows.some(r=>r.id===id)) throw new ServiceError('Заявку не знайдено.','NOT_FOUND');const record={...normalize(draft,readDocuments(storage)),id};write(rows.map(r=>r.id===id?record:r));return record},
    async remove(id) {await wait('remove');const rows=read();if(!rows.some(r=>r.id===id)) throw new ServiceError('Заявку не знайдено.','NOT_FOUND');write(rows.filter(r=>r.id!==id));return {id}}
  }
}
export function createApiService(baseUrl, fetcher=globalThis.fetch) {
  const base=baseUrl.replace(/\/$/,'')
  async function send(path,method='GET',body) {
    let response
    try {response=await fetcher(`${base}/requests${path}`,{method,...(body===undefined?{}:{headers:{'Content-Type':'application/json'},body:JSON.stringify(body)})})}
    catch {throw new ServiceError('Немає зв’язку з API.','NETWORK')}
    if(!response.ok) throw new ServiceError(response.status===404?'Заявку не знайдено.':`Помилка HTTP ${response.status}.`,response.status===404?'NOT_FOUND':'HTTP')
    if(method==='DELETE'||response.status===204) return null
    try {return await response.json()} catch {throw new ServiceError('Некоректний JSON.','FORMAT')}
  }
  const path=id=>'/'+encodeURIComponent(id)
  return {
    async getAll(){return checkList(await send(''),readDocuments())},
    async getById(id){return checkRecord(await send(path(id)),readDocuments())},
    async create(draft){return checkRecord(await send('','POST',normalize(draft,readDocuments())),readDocuments())},
    async update(id,draft){const record=checkRecord(await send(path(id),'PUT',normalize(draft,readDocuments())),readDocuments());if(record.id!==id) throw new ServiceError('API змінив ідентифікатор.','FORMAT');return record},
    async remove(id){await send(path(id),'DELETE');return {id}}
  }
}
const env=import.meta.env || {}
export const sourceMode=env.VITE_REQUEST_SOURCE==='api'?'api':'mock'
export const requestService=sourceMode==='api'?createApiService(env.VITE_API_URL||'/api'):createMockService()
