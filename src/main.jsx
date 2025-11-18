import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import States from './App'
import Counter from './props'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <States/>
   <Counter/>
  </StrictMode>
)
