import { BrowserRouter, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import { NotFound, AboutPage } from './pages/RoutePages.jsx'
import { CatalogPage, DocumentDetails, DocumentEditorPage, SubscribersPage, SubscriberEditorPage } from './pages/RegistryPages.jsx'
import { RegistryProvider } from './context/RegistryContext.jsx'
import AppLayout from './components/AppLayout.jsx'
import { SelectionProvider } from './context/SelectionContext.jsx'
import { RequestsLayout, RequestsPage, NewRequest, EditRequest, RequestDetails } from './pages/CrudPages.jsx'
import { RequestsProvider } from './context/RequestsContext.jsx'
export function ApplicationRoutes({service}) {
  return <RegistryProvider><SelectionProvider><RequestsProvider service={service}><Routes><Route element={<AppLayout/>}><Route index element={<HomePage/>}/><Route path="documents" element={<CatalogPage/>}/><Route path="documents/new" element={<DocumentEditorPage/>}/><Route path="documents/:id/edit" element={<DocumentEditorPage/>}/><Route path="subscribers" element={<SubscribersPage/>}/><Route path="subscribers/new" element={<SubscriberEditorPage/>}/><Route path="subscribers/:id/edit" element={<SubscriberEditorPage/>}/><Route path="documents/:id" element={<DocumentDetails/>}/><Route path="requests" element={<RequestsLayout/>}><Route index element={<RequestsPage/>}/><Route path="new" element={<NewRequest/>}/><Route path=":id" element={<RequestDetails/>}/><Route path=":id/edit" element={<EditRequest/>}/></Route><Route path="about" element={<AboutPage/>}/><Route path="*" element={<NotFound/>}/></Route></Routes></RequestsProvider></SelectionProvider></RegistryProvider>
}

export default function App() { return <BrowserRouter><ApplicationRoutes/></BrowserRouter> }
