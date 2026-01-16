import { Link } from "react-router-dom";

export default function CountryCard({ country }) {
    return (
        <Link to={`country/${country.name.common}`}>
            <div className="h-100 max-w-sm shadow-sm dark:bg-blue-900 dark:border-gray-700 text-gray-900 dark:text-white">
                <img
                    className="w-full h-50 object-cover"
                    src={country.flags.png}
                    alt={`${country.name.common} flag`}
                />
                <div className="p-5">
                    <h2 className="text-xl font-bold mb-2">{country.name.common}</h2>
                    <p className="mb-1">Population: {country.population.toLocaleString()}</p>
                    <p className="mb-1">Region: {country.region}</p>
                    <p className="mb-3">Capital: {country.capital?.[0]}</p>
                </div>
            </div>
        </Link>
    );
};
