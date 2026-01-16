const Pagination = ({ currentPage, onPageChange, totalPages }) => {
    const pages = []
    for (let i = 1; i <= totalPages; i++) {
        pages.push(i)
    }

    return (
        <div className="flex justify-center items-center gap-2 mt-6 pb-6">
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="cursor-pointer px-3 py-1 border rounded text-gray-900 hover:bg-gray-900 hover:text-white dark:text-white dark:hover:bg-white dark:hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Prev
            </button>

            {pages.map((page) => (
                <button
                    key={page}
                    onClick={() => onPageChange(page)}
                    className={`cursor-pointer px-3 py-1 border rounded ${page === currentPage
                        ? 'bg-gray-900 text-white '
                        : 'hover:bg-gray-200 dark:text-white dark:hover:bg-gray-900'
                        }`}
                >
                    {page}
                </button>
            ))}

            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="cursor-pointer px-3 py-1 border rounded text-gray-900 hover:bg-gray-900 hover:text-white dark:text-white dark:hover:bg-white dark:hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Next
            </button>
        </div>
    )
}

export default Pagination
