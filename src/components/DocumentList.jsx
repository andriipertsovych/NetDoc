import DocumentCard from './DocumentCard.jsx'
import EmptyState from './ui/EmptyState.jsx'
export default function DocumentList({ items }) {
  return items.length ? <div className="cards">{items.map(document => <DocumentCard key={document.id} document={document}/>)}</div> : <EmptyState>У реєстрі поки немає документів.</EmptyState>
}
