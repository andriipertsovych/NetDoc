export default function DocumentCard({ document }) {
  return <article className="card"><div className="meta">{document.id} · {document.type}</div><h3>{document.title}</h3><p>{document.subscriber}</p><p>Дата: {document.date}</p><span className="status" data-status={document.status}>{document.status}</span></article>
}
