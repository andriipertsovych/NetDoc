import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { validateRequest } from '../model/requestRules.js'
import { requestService, sourceMode } from '../services/requestService.js'
import { useRegistry } from './RegistryContext.jsx'
const RequestsContext = createContext(null)
export function RequestsProvider({ children, service=requestService }) {
  const {documents}=useRegistry()
  const [items,setItems]=useState([])
  const [status,setStatus]=useState('loading')
  const [error,setError]=useState('')
  const [notice,setNotice]=useState('')
  const [busy,setBusy]=useState(false)
  const revision=useRef(0), lock=useRef(false)
  const reload=useCallback(async()=>{
    if(lock.current) return
    const current=++revision.current
    setStatus('loading');setError('')
    try {const rows=await service.getAll();if(revision.current===current){setItems(rows);setStatus('ready')}}
    catch(e){if(revision.current===current){setError(e.message);setStatus('error')}}
  },[service])
  useEffect(()=>{reload();return()=>{revision.current++}},[reload])
  async function save(draft,id) {
    const result=validateRequest(draft,documents)
    if(!result.ok) return result
    if(lock.current||status!=='ready') return {ok:false,message:'Дочекайтеся завершення операції.'}
    lock.current=true;setBusy(true);revision.current++;setNotice('')
    try {const record=id?await service.update(id,result.value):await service.create(result.value);setItems(previous=>id?previous.map(r=>r.id===id?record:r):[...previous,record]);setNotice(id?'Зміни збережено.':'Заявку створено.');return {ok:true,record}}
    catch(e){return {ok:false,message:e.message}}
    finally {lock.current=false;setBusy(false)}
  }
  async function remove(id) {
    if(lock.current||status!=='ready') return false
    lock.current=true;setBusy(true);revision.current++;setNotice('')
    try {await service.remove(id);setItems(previous=>previous.filter(r=>r.id!==id));setNotice('Заявку видалено.');return true}
    catch(e){setNotice('Помилка видалення: '+e.message);return false}
    finally {lock.current=false;setBusy(false)}
  }
  function failNext(method){service.failNext?.(method);setNotice('Наступна операція завершиться імітованою помилкою.')}
  function failRead(){service.failNext?.('getAll');reload()}
  return <RequestsContext.Provider value={{items,status,error,notice,setNotice,busy,save,remove,reload,failNext,failRead,service,sourceMode}}>{children}</RequestsContext.Provider>
}
export function useRequests(){return useContext(RequestsContext)}
