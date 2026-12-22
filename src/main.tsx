import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import './styles.css'

const root = document.getElementById('root')!
const path = window.location.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/')
const page = <StrictMode><App path={path} /></StrictMode>
if (root.hasChildNodes()) hydrateRoot(root, page)
else createRoot(root).render(page)
