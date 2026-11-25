import { createContext, useContext, useState } from 'react'
import { requests as seed } from '../data/requests.js'
import { validateRequest } from '../model/requestRules.js'
const RequestsContext = createContext(null)
export function RequestsProvider({ children }) {
  const [items, setItems] = useState(() => seed.map(r => ({...r})))
  const [notice, setNotice] = useState('')
  function save(draft, id) {
    const result = validateRequest(draft)
    if (!result.ok) return result
    if (id && !items.some(r => r.id === id)) return {ok:false, message:'Заявку не знайдено.'}
    const record = {...result.value, id: id || `R-${crypto.randomUUID()}`}
    setItems(previous => id ? previous.map(r => r.id === id ? record : r) : [...previous, record])
    setNotice(id ? 'Зміни збережено.' : 'Заявку створено.')
    return {ok:true, record}
  }
  function remove(id) {
    if (!items.some(r => r.id === id)) return false
    setItems(previous => previous.filter(r => r.id !== id))
    setNotice('Заявку видалено.')
    return true
  }
  return <RequestsContext.Provider value={{items, notice, setNotice, save, remove}}>{children}</RequestsContext.Provider>
}
export function useRequests() { return useContext(RequestsContext) }
