import { useCounrtyContext } from '../../Context/CountryContext';
import CountryCard from '../../Components/CountryCard/CountryCard';
import Pagination from '../../Components/Pagination/Pagination';
import { useEffect} from 'react';
import Search from '../../Components/Search/Search';
import Filter from '../../Components/Filter/Filter';
import { useSearchParams } from 'react-router-dom';

export default function Home() {
    const { countries, loading, err } = useCounrtyContext();
    const countriesPerPage = 12;
    const [searchParams, setSearchParams] = useSearchParams();
    console.log('searchParams: ', searchParams);
    const searchTerm = searchParams.get('q')?.toLowerCase() || '';
    const selectedRegion = searchParams.get('region')?.toLowerCase() || '';
    const currentPage = parseInt(searchParams.get('page') || '1', 10);
    const filteredCountries = countries.filter((country) => {
        const matchesSearch = country.name.common.toLowerCase().includes(searchTerm);
        const matchesRegion = selectedRegion
            ? country.region.toLowerCase() === selectedRegion.toLowerCase()
            : true;
        return matchesSearch && matchesRegion;
    });
    // console.log(filteredCountries)
    const totalPages = Math.ceil(filteredCountries.length / countriesPerPage);
    const startIndex = (currentPage - 1) * countriesPerPage;
    const currentCountries = filteredCountries.slice(startIndex, startIndex + countriesPerPage);
    const onPageChange = (page) =>
        setSearchParams((prev) => {
            const newParams = new URLSearchParams(prev);
            newParams.set('page', page.toString());
            return newParams;
        })

    useEffect(() => {
        onPageChange(currentPage)
    }, [searchTerm, selectedRegion]);

    if (loading) return <p className="text-center mt-8">Loading...</p>;
    if (err) return <p className="text-center mt-8 text-red-500">Error loading data.</p>;
    // console.log("Search term:", searchTerm);
    // console.log("Selected region:", selectedRegion);
    // console.log("Filtered countries:", filteredCountries.map(c => c.name.common));

    return (
        <>
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-4">
                <div className="w-full sm:w-1/2">
                    <Search />
                </div>
                <div className="w-full sm:w-auto sm:ms-auto">
                    <Filter />
                </div>
            </div>


            {(searchTerm || selectedRegion) && (
                <p className="text-gray-700 dark:text-white mt-2 text-center text-sm">
                    {searchTerm && (
                        <>
                            Search: <span className="font-semibold">{searchTerm}</span>
                        </>
                    )}
                    {selectedRegion && (
                        <>
                            {searchTerm ? ' | ' : ''}
                            Region: <span className="font-semibold">{selectedRegion}</span>
                        </>
                    )}
                </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-4 min-h-[700px]">
                {currentCountries.length > 0 ? (
                    currentCountries.map((country) => (
                        <CountryCard key={country.name.common} country={country} />
                    ))
                ) : (
                    <p className="col-span-full text-center text-gray-500">No countries found.</p>
                )}
            </div>

            {filteredCountries.length > countriesPerPage && (
                <Pagination
                    className="flex justify-center items-center mb-6"
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={onPageChange} />
            )}
        </>
    );
}
