import { describe,it,expect } from 'vitest'
import { DOCUMENT_KEY,readDocuments,readSubscribers,validateDocument,validateSubscriber,documentInUse,subscriberInUse,toCsv } from '../model/registry.js'
import { createMockService } from '../services/requestService.js'
import { requests } from '../data/requests.js'
const draft={title:'Договір 004',type:'Договір',subscriber:'001',date:'2026-11-29',status:'Чернетка'}
function storage(){const data=new Map();return {getItem:key=>data.get(key)??null,setItem:(key,value)=>data.set(key,value)}}
describe('Реєстри NetDoc 2.0',()=>{
  it('перевіряє назву, дату та зв’язок з абонентом',()=>{const subs=readSubscribers(storage());expect(validateDocument(draft,subs).ok).toBe(true);for(const patch of [{title:' '},{subscriber:'999'},{date:'2026-02-30'},{status:'unknown'}])expect(validateDocument({...draft,...patch},subs).ok).toBe(false)})
  it('відхиляє повторний номер абонента',()=>{const subs=readSubscribers(storage());expect(validateSubscriber(subs[0],subs).errors.id).toBeTruthy();expect(validateSubscriber(subs[0],subs,'001').ok).toBe(true)})
  it('захищає пов’язані записи',()=>{const docs=readDocuments(storage());expect(documentInUse('D-001',requests)).toBe(true);expect(documentInUse('D-003',requests)).toBe(false);expect(subscriberInUse('003',docs,requests)).toBe(true)})
  it('не відновлює seed для порожнього реєстру',()=>{const store=storage();store.setItem(DOCUMENT_KEY,'[]');expect(readDocuments(store)).toEqual([])})
  it('підтримує заявки до нового локального документа',async()=>{const store=storage();const doc={id:'D-test',...validateDocument(draft,readSubscribers(store)).value};store.setItem(DOCUMENT_KEY,JSON.stringify([...readDocuments(store),doc]));const s=createMockService({storage:store,delay:0});const saved=await s.create({documentId:doc.id,subscriber:'001',description:'Нова заявка на підключення',urgent:false});expect((await s.getById(saved.id)).documentId).toBe(doc.id)})
  it('екранує CSV та формули',()=>{const csv=toCsv([['a;b','a"b','=1+1']]);expect(csv).toBe('\uFEFF"a;b";"a""b";"\'=1+1"')})
})
