import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render( //Cria raiz de componentes react
  <StrictMode>
    <App />
  </StrictMode>,
)
