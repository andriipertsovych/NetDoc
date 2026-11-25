import { describe, it, expect } from 'vitest'
import { validateRequest } from '../model/requestRules.js'
import { filterRequests } from '../model/filterRequests.js'
import { createMockService, createApiService } from '../services/requestService.js'
import { requests } from '../data/requests.js'
const draft={documentId:'D-001',subscriber:'004',description:'Підключення оптоволоконного інтернету',urgent:true}
function storage(){const data=new Map();return {getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)}}
describe('Правила заявок',()=>{
  it('нормалізує пробіли',()=>expect(validateRequest({...draft,subscriber:' 004 '}).value.subscriber).toBe('004'))
  it('відхиляє порожні поля',()=>expect(validateRequest({documentId:'',subscriber:'',description:'',urgent:false}).ok).toBe(false))
  it('перевіряє межі номера абонента',()=>{for(const subscriber of ['12','12345678901','abc'])expect(validateRequest({...draft,subscriber}).ok).toBe(false)})
  it('перевіряє межі опису',()=>{for(const n of [9,301])expect(validateRequest({...draft,urgent:false,description:'а'.repeat(n)}).ok).toBe(false);for(const n of [10,300])expect(validateRequest({...draft,urgent:false,description:'а'.repeat(n)}).ok).toBe(true)})
  it('вимагає 20 символів для термінової заявки',()=>{expect(validateRequest({...draft,description:'а'.repeat(19)}).ok).toBe(false);expect(validateRequest({...draft,description:'а'.repeat(20)}).ok).toBe(true)})
  it('поєднує фільтри без мутації',()=>{const before=JSON.stringify(requests);expect(filterRequests(requests,{q:'монтаж',priority:'urgent'}).map(r=>r.id)).toEqual(['R-001']);expect(JSON.stringify(requests)).toBe(before)})
})
describe('Сервіс',()=>{
  it('CRUD та повторне читання зі сховища',async()=>{const store=storage(),s=createMockService({storage:store,delay:0});const r=await s.create(draft);const updated=await s.update(r.id,{...draft,subscriber:'005'});expect(updated.id).toBe(r.id);expect((await createMockService({storage:store,delay:0}).getById(r.id)).subscriber).toBe('005');await s.remove(r.id);await expect(s.getById(r.id)).rejects.toMatchObject({code:'NOT_FOUND'})})
  it('одноразова відмова та повтор',async()=>{const s=createMockService({storage:storage(),delay:0});s.failNext('getAll');await expect(s.getAll()).rejects.toMatchObject({code:'MOCK_FAILURE'});expect(await s.getAll()).toHaveLength(2)})
  it('порожня колекція не відновлює seed',async()=>{const store=storage(),s=createMockService({storage:store,delay:0});for(const r of await s.getAll())await s.remove(r.id);expect(await createMockService({storage:store,delay:0}).getAll()).toEqual([])})
  it('API відхиляє HTTP 404',async()=>{const s=createApiService('/api',async()=>({ok:false,status:404}));await expect(s.getById('missing')).rejects.toMatchObject({code:'NOT_FOUND'})})
  it('API видаляє без JSON для 204',async()=>{const s=createApiService('/api',async()=>({ok:true,status:204}));expect(await s.remove('R-001')).toEqual({id:'R-001'})})
})
