import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Track current build version without clearing user preferences (e.g. cookie consent)
const APP_VERSION = '2.3';
try {
  if (window.localStorage.getItem('app_version') !== APP_VERSION) {
    window.localStorage.setItem('app_version', APP_VERSION);
  }
} catch {
  // Ignore storage errors in restricted environments
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
