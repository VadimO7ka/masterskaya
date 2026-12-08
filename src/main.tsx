import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Home } from './Home'
import { Layout, NotFound } from './Layout'
import { Catalog, ImportWorkshops, Statistics, WorkshopDetail, WorkshopForm } from './WorkshopPages'
import './style.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter><Routes><Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="workshops" element={<Catalog />} />
      <Route path="workshops/:id" element={<WorkshopDetail />} />
      <Route path="workshops/new" element={<WorkshopForm />} />
      <Route path="workshops/:id/edit" element={<WorkshopForm />} />
      <Route path="stats" element={<Statistics />} />
      <Route path="import" element={<ImportWorkshops />} />
      <Route path="*" element={<NotFound />} />
    </Route></Routes></BrowserRouter>
  </StrictMode>,
)
