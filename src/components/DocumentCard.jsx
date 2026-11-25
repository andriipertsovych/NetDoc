import { Link } from 'react-router-dom'
import { useState } from 'react'
import StatusBadge from './StatusBadge.jsx'
import AppButton from './ui/AppButton.jsx'
export default function DocumentCard({ document, selected, onSelect }) {
  const [expanded, setExpanded] = useState(false)
  return <article className={`card ${selected ? 'selected' : ''}`}><div className="meta">{document.id} · {document.type}</div><h3>{document.title}</h3><p>{document.subscriber}</p><p>Дата: {document.date}</p><StatusBadge status={document.status}/><div className="actions"><Link className="button secondary" to={`/documents/${encodeURIComponent(document.id)}`}>Відкрити</Link><AppButton variant="secondary" aria-expanded={expanded} onClick={() => setExpanded(value => !value)}>{expanded ? 'Згорнути' : 'Деталі'}</AppButton><AppButton onClick={() => onSelect(document.id)} aria-pressed={selected}>{selected ? 'Вибрано' : 'Вибрати'}</AppButton></div>{expanded && <p>Документ {document.type.toLowerCase()} для обліку послуг абонента. Поточний статус: {document.status}.</p>}</article>
}
