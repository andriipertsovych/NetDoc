import { afterEach,describe,it,expect } from 'vitest'
import { cleanup,render,screen,fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ApplicationRoutes } from '../App.jsx'
import { createMockService } from '../services/requestService.js'
import { DOCUMENT_KEY,SUBSCRIBER_KEY,readDocuments,readSubscribers } from '../model/registry.js'
function setup(path){const data=new Map();const service=createMockService({storage:{getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)},delay:0});render(<MemoryRouter initialEntries={[path]}><ApplicationRoutes service={service}/></MemoryRouter>)}
afterEach(()=>{cleanup();localStorage.removeItem(DOCUMENT_KEY);localStorage.removeItem(SUBSCRIBER_KEY)})
describe('Інтерфейс нових реєстрів',()=>{
  it('показує помилки форми документа та зберігає коректний запис',async()=>{setup('/documents/new');fireEvent.click(screen.getByRole('button',{name:'Зберегти документ'}));expect(screen.getByText('Назва має містити 3–120 символів.')).toBeTruthy();fireEvent.change(screen.getByLabelText('Назва документа'),{target:{value:'Тестовий договір'}});fireEvent.change(screen.getByLabelText('Абонент'),{target:{value:'001'}});fireEvent.click(screen.getByRole('button',{name:'Зберегти документ'}));expect(await screen.findByRole('heading',{name:'Тестовий договір'})).toBeTruthy();expect(readDocuments().some(d=>d.title==='Тестовий договір')).toBe(true)})
  it('створює нового абонента з унікальним номером',async()=>{setup('/subscribers/new');fireEvent.change(screen.getByLabelText('Номер абонента'),{target:{value:'004'}});fireEvent.change(screen.getByLabelText('Назва / ім’я'),{target:{value:'Тестовий абонент'}});fireEvent.change(screen.getByLabelText('Тариф'),{target:{value:'Домашній 500'}});fireEvent.click(screen.getByRole('button',{name:'Зберегти абонента'}));expect(await screen.findByRole('heading',{name:'Абоненти'})).toBeTruthy();expect(readSubscribers().some(s=>s.id==='004')).toBe(true)})
})
