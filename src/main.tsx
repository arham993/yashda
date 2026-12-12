import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, HashRouter, MemoryRouter } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import '@fontsource/manrope/latin-700.css'
import '@fontsource/manrope/latin-800.css'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-500.css'
import '@fontsource/inter/latin-600.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import './index.css'
import App from './App'

declare const __HASH_ROUTER__: boolean
// Embedded previews (about:, blob:, data:) cannot use URL routing, so they keep the route in memory.
const Router = !__HASH_ROUTER__ ? BrowserRouter : ['http:', 'https:', 'file:'].includes(location.protocol) ? HashRouter : MemoryRouter

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode><MotionConfig reducedMotion="user"><Router basename={__HASH_ROUTER__ ? undefined : import.meta.env.BASE_URL}><App /></Router></MotionConfig></React.StrictMode>,
)
