import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { useCounrtyContext } from '../../Context/CountryContext';

export default function Filter() {
    const { countries, loading, err } = useCounrtyContext();
    const [searchParams, setSearchParams] = useSearchParams();
    const region = searchParams.get('region') || '';

    if (loading) return null;
    if (err) return <p className="text-red-500">Error loading filter</p>;

    const regions = Array.from(
        new Set(countries.map((country) => country.region))
    ).filter(Boolean).sort();

    const handleChange = (e) => {
        const newRegion = e.target.value;
        const updatedParams = new URLSearchParams(searchParams.toString());

        if (newRegion) {
            updatedParams.set('region', newRegion);
        } else {
            updatedParams.delete('region');
        }

        console.log('Updating region to:', newRegion);
        setSearchParams(updatedParams, { replace: true });
    };

    return (
        <div className="flex justify-center my-4">
            <select
                value={region}
                onChange={handleChange}
                className="px-4 py-2 border rounded-md border-gray-300 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
                <option value="">Select a Region</option>
                {regions.map((region) => (
                    <option key={region} value={region}>
                        {region}
                    </option>
                ))}
            </select>
        </div>
    );
}
