import React, { useContext } from 'react'
import { createContext } from 'react'

export const CountryContext = createContext()
export const useCounrtyContext = () => {
    const context = useContext(CountryContext)
    if (!context) { throw new Error('country context is used outside provider') }
    return context
};
