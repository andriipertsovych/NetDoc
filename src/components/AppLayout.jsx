export default function AppLayout({ children }) {
  return <><header><strong>NetDoc</strong><nav aria-label="Основна навігація"><a href="#overview">Головна</a><a href="#documents">Документи</a><a href="#request">Нова заявка</a><a href="#about">Про систему</a></nav></header><main>{children}</main><footer>NetDoc · Навчальний проєкт · 2026</footer></>
}
