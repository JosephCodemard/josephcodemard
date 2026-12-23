// Roboto is bundled with the site, so visitors make no requests to Google Fonts.
import '@fontsource/roboto/latin-700.css'
import '@fontsource/roboto/latin-400.css'
import './style.css'

const root = document.documentElement
const button = document.querySelector('#theme-toggle')
const system = matchMedia('(prefers-color-scheme: dark)')

function apply(theme) {
  root.dataset.theme = theme
  const label = `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`
  button.setAttribute('aria-label', label)
  button.title = label
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#000000' : '#ffffff'
}

function saved() {
  try {
    return localStorage.getItem('theme')
  } catch {
    return null
  }
}

button.addEventListener('click', () => {
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark'
  apply(theme)
  try {
    localStorage.setItem('theme', theme)
  } catch {}
})

// Follow the system setting until the visitor picks a theme.
system.addEventListener('change', () => {
  if (!saved()) apply(system.matches ? 'dark' : 'light')
})

apply(root.dataset.theme)
