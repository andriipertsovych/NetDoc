import { Link } from 'react-router-dom'
import Section from '../components/ui/Section.jsx'
export function NotFound(){return <Section title="404 — Сторінку не знайдено"><Link to="/">Повернутися на головну</Link></Section>}
export function AboutPage(){return <section className="panel"><h1>Про систему</h1><p>NetDoc — навчальний вебзастосунок для документообігу інтернет-провайдера. Реєстри документів, абонентів і заявок підтримують створення, редагування, видалення та пошук. Дані зберігаються локально в браузері; доступні CSV-експорт, статистика та дві теми оформлення.</p><p>ReactJS, Vite, React Router, Context API, LocalStorage та Vitest. Реальний сервер і авторизація не підключені. Не вводьте персональні дані реальних абонентів.</p></section>}
