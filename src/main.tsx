import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Home } from './Home'
import './style.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <header><div className="shell bar"><a className="brand" href="/"><i />Мастерская</a>
      <nav aria-label="Основное меню"><a href="#upcoming">Ближайшие занятия</a></nav>
    </div></header>
    <main className="shell"><Home /></main>
  </StrictMode>,
)
