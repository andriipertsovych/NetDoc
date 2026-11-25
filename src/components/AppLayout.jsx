import { NavLink, Outlet } from 'react-router-dom'
export default function AppLayout() {
  return <><header><strong>NetDoc</strong><nav aria-label="Основна навігація"><NavLink to="/" end>Головна</NavLink><NavLink to="/documents">Документи</NavLink><NavLink to="/requests">Заявки</NavLink><NavLink to="/about">Про систему</NavLink></nav></header><main><Outlet/></main><footer>NetDoc · Навчальний проєкт · 2026</footer></>
}
