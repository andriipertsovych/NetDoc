import DocumentList from '../components/DocumentList.jsx'
import Section from '../components/ui/Section.jsx'
import RequestPage from './RequestPage.jsx'
import { documents } from '../data/documents.js'
export default function HomePage() {
  return <><Section id="overview"><p className="eyebrow">Внутрішній документообіг</p><h1>Документи інтернет-провайдера</h1><p>Єдиний реєстр договорів, заявок та актів.</p><div className="stats"><div><b>{documents.length}</b> Документів</div><div><b>{documents.filter(d => d.status === 'Підписано').length}</b> Підписано</div><div><b>{documents.filter(d => d.status === 'На розгляді').length}</b> На розгляді</div></div></Section><Section id="documents" title="Реєстр документів"><DocumentList items={documents}/></Section><RequestPage document={documents.find(d => d.type === 'Заявка')}/><Section id="about" title="Про систему"><p>Початкова версія для перегляду документів. Дані демонстраційні.</p></Section></>
}
