import StatusBadge from './StatusBadge.jsx'
export default function DocumentCard({ document }) {
  return <article className="card"><div className="meta">{document.id} · {document.type}</div><h3>{document.title}</h3><p>{document.subscriber}</p><p>Дата: {document.date}</p><StatusBadge status={document.status}/></article>
}
