import { useSearchParams } from 'react-router-dom';

export default function Search() {
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get('q') || '';
    const handleChange = (e) => {
        const value = e.target.value;
        const newParams = new URLSearchParams(searchParams)

        if (value) {
            newParams.set("q", value)
        } else {
            newParams.delete('q')
        }

        setSearchParams(newParams)
    }

    return (

        <div className="relative">
            <input
                type="search"
                name="search"
                id="search"
                value={query}
                onChange={handleChange}
                placeholder="Search countries..."
                className="w-full px-4 py-2 pr-10 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-white dark:border-gray-600"
            />

        </div>
    );
}
