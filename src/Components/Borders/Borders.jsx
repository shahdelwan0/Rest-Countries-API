import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Borders({ borders }) {
    const [borderCountries, setBorderCountries] = useState([]);

    useEffect(() => {
        const fetchBorders = async () => {
            try {
                const codes = borders.join(',');
                const res = await fetch(`https://restcountries.com/v3.1/alpha?codes=${codes}`);
                const data = await res.json();
                setBorderCountries(data);
            } catch (err) {
                console.error('Failed to fetch border countries:', err);
            }
        };

        if (borders?.length) {
            fetchBorders();
        }
    }, [borders]);

    if (!borders?.length) return null;

    return (
        <div className="mt-6">
            <p className="text-lg font-semibold mb-2">Border Countries:</p>
            <div className="flex flex-wrap gap-2">
                {borderCountries.map((country) => (
                    <Link
                        to={`/country/${country.name.common}`}
                        key={country.cca3}
                        className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                    >
                        {country.name.common}
                    </Link>
                ))}
            </div>
        </div>
    );
}
