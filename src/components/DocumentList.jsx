import DocumentCard from './DocumentCard.jsx'
import EmptyState from './ui/EmptyState.jsx'
export default function DocumentList({ items, selectedId, onSelect }) {
  return items.length ? <div className="cards">{items.map(document => <DocumentCard key={document.id} document={document} selected={document.id === selectedId} onSelect={onSelect}/>)}</div> : <EmptyState>Документів за заданими умовами не знайдено.</EmptyState>
}
