import React, { useEffect, useState } from 'react'
import { API_URL } from '../API_URL'
import { CountryContext } from './CountryContext'

const CountryProvider = ({ children }) => {
    const [countries, setCountries] = useState([])
    const [loading, setLoading] = useState(false)
    const [err, setErr] = useState(null)

    useEffect(() => {
        setLoading(true)
        fetch(API_URL)
            .then((res) => {
                return res.json()
            })
            .then((data) => {
                console.log("countries data:", data)
                setCountries(data)
                setLoading(false)
            })
            .catch((err) => {
                setErr(err)
                console.error("Failed to fetch countries:", err)
                setLoading(false)
            })
    }, [])
    return (
        <CountryContext.Provider value={{ countries, loading, err }}>
            {children}
        </CountryContext.Provider>
    )
}

export default CountryProvider
