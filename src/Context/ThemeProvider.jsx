import React, { useEffect, useState } from 'react'
import { ThemeContext } from './ThemeContext'

const ThemeProvider = ({ children }) => {
    const [dark, setDarkTheme] = useState(() => {
        const initTheme = localStorage.getItem('theme')
        if (initTheme === 'dark') return true
        if (initTheme === 'light') return false

        return window.matchMedia("(prefers-color-scheme: dark)").matches
    })

    useEffect(() => {
        document.documentElement.classList.toggle("dark", dark)
        localStorage.setItem("theme", dark ? "dark" : "light")

    }, [dark])
    return (
        <ThemeContext.Provider value={{ dark, setDarkTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}

export default ThemeProvider
