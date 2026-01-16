import { useParams } from 'react-router-dom';
import { useCounrtyContext } from '../../Context/CountryContext';
import Borders from '../../Components/Borders/Borders';

export default function CountyDetail() {
    const { name } = useParams()
    const { countries } = useCounrtyContext()


    const country = countries.find((country) => country.name.common.toLowerCase() === name.toLowerCase())



    if (!country) {
        return <p className="text-center text-lg py-12">Loading country details...</p>;
    }

    console.log("bordersss", country.borders)
    console.log("tld", country.cioc)
    return (

        <div className="h-[671px] flex items-center justify-center">
            <div className="flex flex-col items-center md:flex-row md:items-center md:gap-20 max-w-5xl mx-auto text-gray-950 dark:text-white">
                <div className="flex justify-center md:justify-start mb-8 md:mb-0">
                    <img
                        src={country.flags.svg}
                        alt={`${country.name.common} flag`}
                        className="w-[500px] max-w-full h-auto  shadow"
                    />
                </div>
                <div className="flex-1">
                    <h1 className="text-4xl font-bold mb-8">{country.name.common}</h1>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                        <div className="space-y-2">
                            <p><strong>Native Name:</strong> {
                                country.name.nativeName
                                    ? Object.values(country.name.nativeName)[0]?.official
                                    : 'N/A'
                            }</p>
                            <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
                            <p><strong>Region:</strong> {country.region}</p>
                            <p><strong>Subregion:</strong> {country.subregion}</p>
                            <p><strong>Capital:</strong> {country.capital?.[0] || 'N/A'}</p>
                        </div>
                        <div className="space-y-2">
                            <p><strong>Top Level Domain:</strong> {country.tld?.[0]}</p>
                            <p><strong>Currencies:</strong> {country.currencies && Object.values(country.currencies).map(c => c.name).join(', ')}</p>
                            <p><strong>Languages:</strong> {country.languages && Object.values(country.languages).join(', ')}</p>
                        </div>
                    </div>
                    {country.borders && (
                        <Borders borders={country.borders} />
                    )}
                </div>
            </div>
        </div>


    );
}