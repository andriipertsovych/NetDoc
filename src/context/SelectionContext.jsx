import { createContext, useContext, useEffect, useState } from 'react'
import { useRegistry } from './RegistryContext.jsx'
const SelectionContext = createContext(null)
export function SelectionProvider({ children }) {
  const {documents}=useRegistry()
  const [selectedId, setSelectedId] = useState('')
  const selected = documents.find(item => item.id === selectedId)
  useEffect(() => {
    const previous = document.title
    document.title = selected ? `NetDoc — ${selected.title}` : 'NetDoc'
    return () => { document.title = previous }
  }, [selected])
  return <SelectionContext.Provider value={{ selectedId, selected, select: setSelectedId }}>{children}</SelectionContext.Provider>
}
export function useSelection() {
  return useContext(SelectionContext)
}
