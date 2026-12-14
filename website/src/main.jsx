import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'

createRoot(document.getElementById('root')).render(<App />)

// Pause infinite CSS animations in sections that are off screen, so only what is visible costs paint time.
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.target.classList.toggle('is-off', !e.isIntersecting)),
  { rootMargin: '200px 0px' }
)
requestAnimationFrame(() => document.querySelectorAll('main > *').forEach((el) => io.observe(el)))
