import HomePage from './pages/HomePage.jsx'
import AppLayout from './components/AppLayout.jsx'
import { SelectionProvider } from './context/SelectionContext.jsx'
export default function App() {
  return <SelectionProvider><AppLayout><HomePage/></AppLayout></SelectionProvider>
}
