export function filterRequests(items, {q='', priority='', sort='new'}={}) {
  const text=q.trim().toLowerCase()
  const filtered=items.filter(r=>`${r.id} ${r.subscriber} ${r.description} ${r.documentId}`.toLowerCase().includes(text)&&(!priority||r.urgent===(priority==='urgent')))
  if(sort==='subscriber') filtered.sort((a,b)=>a.subscriber.localeCompare(b.subscriber,'uk',{numeric:true}))
  else if(sort!=='old') filtered.reverse()
  return filtered
}
