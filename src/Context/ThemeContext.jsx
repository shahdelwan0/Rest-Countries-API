import React, { createContext, useContext } from 'react'

export const ThemeContext = createContext();
export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('theme context used outside provider')
    }
    return context
};
