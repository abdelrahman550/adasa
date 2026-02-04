import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import '../node_modules/bootstrap/dist/css/bootstrap.min.css'
import '../node_modules/bootstrap/dist/js/bootstrap.bundle.js'
import './index.css'
import '../src/all.min.css'
import '../src/all.min.js'
import '../src/media-query.css'

createRoot(document.getElementById('root')).render(
    <App />
)
