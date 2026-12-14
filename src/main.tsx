import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import { uOf } from './ui'

// --u = 1 px de la maquette : 1440 sur ordinateur, 390 sur mobile (plafonné pour les tablettes)
const setU = () => document.documentElement.style.setProperty('--u', `${uOf(document.documentElement.clientWidth)}px`)
setU()
new ResizeObserver(setU).observe(document.documentElement)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
