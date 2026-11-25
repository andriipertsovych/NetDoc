import { useState } from 'react'
export function useDocumentFilters(items) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('')
  const term = query.trim().toLowerCase()
  const filtered = items.filter(item => (!status || item.status === status) && [item.id, item.title, item.type, item.subscriber].some(value => value.toLowerCase().includes(term)))
  function reset() { setQuery(''); setStatus('') }
  return { query, setQuery, status, setStatus, filtered, reset }
}
