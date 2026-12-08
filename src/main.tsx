import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

createRoot(document.getElementById('root')!).render(
  <StrictMode><main><h1>Мастерская</h1><p>Календарь мастер-классов</p></main></StrictMode>,
)
