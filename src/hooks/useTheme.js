import { useState, useEffect } from 'react'

const THEME_KEY = 'theme'

const getStoredTheme = () => localStorage.getItem(THEME_KEY) ?? 'dark'

const useTheme = () => {
  const [theme, setTheme] = useState(getStoredTheme)

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light')
    localStorage.setItem(THEME_KEY, theme)
  }, [theme])

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))

  return { theme, toggleTheme }
}

export default useTheme
