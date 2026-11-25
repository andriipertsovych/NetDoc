import DocumentCard from '../components/DocumentCard.jsx'
import { documents } from '../data/documents.js'
export default function HomePage() {
  return <main><section id="overview"><p className="eyebrow">Внутрішній документообіг</p><h1>Документи інтернет-провайдера</h1><p>Єдиний реєстр договорів, заявок та актів.</p><div className="stats"><div><b>{documents.length}</b> Документів</div><div><b>{documents.filter(d => d.status === 'Підписано').length}</b> Підписано</div><div><b>{documents.filter(d => d.status === 'На розгляді').length}</b> На розгляді</div></div></section><section id="documents"><h2>Реєстр документів</h2>{documents.length ? <div className="cards">{documents.map(document => <DocumentCard key={document.id} document={document} />)}</div> : <p>У реєстрі поки немає документів.</p>}</section><section id="about"><h2>Про систему</h2><p>Початкова версія для перегляду документів. Дані демонстраційні.</p></section></main>
}
