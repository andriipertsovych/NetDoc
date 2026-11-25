import { useSearchParams } from 'react-router-dom'
export function useDocumentFilters(items) {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') || ''
  const status = params.get('status') || ''
  const term = query.trim().toLowerCase()
  const filtered = items.filter(item => (!status || item.status === status) && [item.id, item.title, item.type, item.subscriber].some(value => value.toLowerCase().includes(term)))
  function update(key, value, replace = false) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value); else next.delete(key)
    setParams(next, { replace })
  }
  return { query, status, filtered, setQuery: value => update('q', value, true), setStatus: value => update('status', value), reset: () => setParams({}) }
}
