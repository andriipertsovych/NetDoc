import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import { CatalogPage, DocumentDetails, NotFound, AboutPage } from './pages/RoutePages.jsx'
import AppLayout from './components/AppLayout.jsx'
import { SelectionProvider } from './context/SelectionContext.jsx'
import { RequestsLayout, RequestsPage, NewRequest, EditRequest, RequestDetails } from './pages/CrudPages.jsx'
import { RequestsProvider } from './context/RequestsContext.jsx'
export default function App() {
  return <BrowserRouter><SelectionProvider><RequestsProvider><Routes><Route element={<AppLayout/>}><Route index element={<HomePage/>}/><Route path="documents" element={<CatalogPage/>}/><Route path="documents/:id" element={<DocumentDetails/>}/><Route path="requests" element={<RequestsLayout/>}><Route index element={<RequestsPage/>}/><Route path="new" element={<NewRequest/>}/><Route path=":id" element={<RequestDetails/>}/><Route path=":id/edit" element={<EditRequest/>}/></Route><Route path="about" element={<AboutPage/>}/><Route path="*" element={<NotFound/>}/></Route></Routes></RequestsProvider></SelectionProvider></BrowserRouter>
}
