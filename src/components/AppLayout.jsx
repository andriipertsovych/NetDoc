import { useEffect,useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useRegistry } from '../context/RegistryContext.jsx'
const links=[['/','Головна','home'],['/documents','Документи','file'],['/requests','Заявки','list'],['/subscribers','Абоненти','users'],['/about','Про систему','info']]
const paths={home:'M3 10 12 3l9 7v10h-6v-7H9v7H3z',file:'M6 3h8l4 4v14H6z M14 3v5h4 M9 12h6 M9 16h6',list:'M5 5h14v15H5z M9 9h6 M9 13h6 M9 17h6',users:'M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M20 21v-2a4 4 0 0 0-3-4 M17 3a4 4 0 0 1 0 8',info:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 11v6 M12 7v1'}
export function Icon({name}) {return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>}
export default function AppLayout() {
  const [dark,setDark]=useState(()=>{try{return localStorage.getItem('netdoc.theme')==='dark'}catch{return false}})
  const [open,setOpen]=useState(false)
  const {pathname}=useLocation();const {error}=useRegistry()
  useEffect(()=>{document.documentElement.dataset.theme=dark?'dark':'light';try{localStorage.setItem('netdoc.theme',dark?'dark':'light')}catch{}},[dark])
  useEffect(()=>setOpen(false),[pathname])
  const current=links.find(([path])=>path==='/'?pathname==='/':pathname.startsWith(path))
  return <div className="app-shell"><aside className={`sidebar ${open?'open':''}`}><NavLink className="brand" to="/"><span className="brand-mark">N</span><span>NetDoc<small>ISP workspace</small></span></NavLink><span className="nav-label">РОБОЧИЙ ПРОСТІР</span><nav aria-label="Основна навігація">{links.map(([path,label,icon])=><NavLink key={path} to={path} end={path==='/'}><Icon name={icon}/>{label}</NavLink>)}</nav><div className="sidebar-bottom"><span className="online-dot"/> Локальний робочий простір <small>Навчальний проєкт · 2026</small></div></aside><div className="workspace"><header className="topbar"><div className="topbar-title"><button className="menu-toggle" aria-label="Відкрити меню" aria-expanded={open} onClick={()=>setOpen(v=>!v)}>☰</button><span>NetDoc</span><span className="crumb">/</span><strong>{current?.[1]||'Сторінка'}</strong></div><button className="theme-toggle" onClick={()=>setDark(v=>!v)} aria-pressed={dark}>{dark?'☀ Світла тема':'☾ Темна тема'}</button></header><main>{error&&<p className="error" role="alert">Помилка реєстру: {error}</p>}<Outlet/></main><footer>NetDoc · Веб-система документообігу · Навчальні дані</footer></div></div>
}
