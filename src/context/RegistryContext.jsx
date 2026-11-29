import { createContext, useContext, useState } from 'react'
import { DOCUMENT_KEY, SUBSCRIBER_KEY, readDocuments, readSubscribers, validateDocument, validateSubscriber } from '../model/registry.js'
const RegistryContext=createContext(null)
export function RegistryProvider({children}) {
  const [initial]=useState(()=>{try{return {documents:readDocuments(),subscribers:readSubscribers(),error:''}}catch(e){return {documents:[],subscribers:[],error:e.message}}})
  const [documents,setDocuments]=useState(initial.documents),[subscribers,setSubscribers]=useState(initial.subscribers)
  function persist(key,rows,setRows) {
    if(initial.error)return {ok:false,message:initial.error}
    try{localStorage.setItem(key,JSON.stringify(rows));setRows(rows);return {ok:true}}
    catch(e){return {ok:false,message:'Не вдалося зберегти дані: '+e.message}}
  }
  function saveDocument(draft,id) {
    const result=validateDocument(draft,subscribers);if(!result.ok)return result
    const record={...result.value,id:id||`D-${crypto.randomUUID()}`}
    const saved=persist(DOCUMENT_KEY,id?documents.map(d=>d.id===id?record:d):[...documents,record],setDocuments)
    return {...saved,record}
  }
  function removeDocument(id) {return persist(DOCUMENT_KEY,documents.filter(d=>d.id!==id),setDocuments)}
  function saveSubscriber(draft,id) {
    const result=validateSubscriber(id?{...draft,id}:draft,subscribers,id);if(!result.ok)return result
    const record=result.value
    const saved=persist(SUBSCRIBER_KEY,id?subscribers.map(s=>s.id===id?record:s):[...subscribers,record],setSubscribers)
    return {...saved,record}
  }
  function removeSubscriber(id){return persist(SUBSCRIBER_KEY,subscribers.filter(s=>s.id!==id),setSubscribers)}
  return <RegistryContext.Provider value={{documents,subscribers,error:initial.error,saveDocument,removeDocument,saveSubscriber,removeSubscriber}}>{children}</RegistryContext.Provider>
}
export const useRegistry=()=>useContext(RegistryContext)
