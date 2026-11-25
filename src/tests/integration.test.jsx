import { afterEach, describe, it, expect } from 'vitest'
import { cleanup, render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ApplicationRoutes } from '../App.jsx'
import { createMockService } from '../services/requestService.js'
afterEach(cleanup)
function setup(path,delay=30){const data=new Map();const service=createMockService({storage:{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)},delay});render(<MemoryRouter initialEntries={[path]}><ApplicationRoutes service={service}/></MemoryRouter>);return service}
async function fill(){await screen.findByRole('heading',{name:'Нова заявка'});fireEvent.change(screen.getByLabelText('Документ'),{target:{value:'D-001'}});fireEvent.change(screen.getByLabelText('Абонент'),{target:{value:'004'}});fireEvent.change(screen.getByLabelText('Опис заявки'),{target:{value:'Підключення оптоволоконного інтернету'}})}
describe('Маршрути та форма',()=>{
  it('показує 404',()=>{setup('/unknown');expect(screen.getByText('404 — Сторінку не знайдено')).toBeTruthy()})
  it('завантаження і реєстр',async()=>{setup('/requests');expect(screen.getByText('Завантаження заявок…')).toBeTruthy();expect(await screen.findByRole('heading',{name:'Реєстр заявок'})).toBeTruthy()})
  it('порожня форма показує помилки',async()=>{setup('/requests/new');await screen.findByRole('heading',{name:'Нова заявка'});fireEvent.click(screen.getByRole('button',{name:'Зберегти заявку'}));expect(await screen.findByText('Введіть від 3 до 10 цифр.')).toBeTruthy()})
  it('створення переходить до деталей',async()=>{setup('/requests/new',100);await fill();fireEvent.click(screen.getByRole('button',{name:'Зберегти заявку'}));expect(screen.getByRole('button',{name:'Збереження…'}).disabled).toBe(true);expect(await screen.findByRole('heading',{name:'Деталі заявки'})).toBeTruthy();expect(screen.getByText('Заявку створено.')).toBeTruthy()})
  it('відмова зберігає чернетку',async()=>{const s=setup('/requests/new');await fill();s.failNext('create');fireEvent.click(screen.getByRole('button',{name:'Зберегти заявку'}));expect(await screen.findByText('Імітована помилка сервісу. Спробуйте повторити.')).toBeTruthy();expect(screen.getByLabelText('Абонент').value).toBe('004')})
  it('помилка читання та повтор',async()=>{setup('/requests');await screen.findByRole('heading',{name:'Реєстр заявок'});fireEvent.click(screen.getByRole('button',{name:'Імітувати помилку читання'}));fireEvent.click(await screen.findByRole('button',{name:'Повторити'}));expect(await screen.findByRole('heading',{name:'Реєстр заявок'})).toBeTruthy()})
  it('відсутній запис',async()=>{setup('/requests/missing');expect(await screen.findByRole('heading',{name:'Заявку не знайдено'})).toBeTruthy()})
})
