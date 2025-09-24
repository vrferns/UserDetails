import React from "react";

const Pagination = ({ totalRecords, rowsPerPage, currentPage, setCurrentPage }) => {
    const totalPages = Math.ceil(totalRecords / rowsPerPage);

    return (
        <div className="flex items-center space-y-4 space-x-2">
            <div></div>
            <button
                className="px-3 py-1 border rounded-xl disabled:opacity-50"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
            >
                Prev
            </button>
            {[...Array(totalPages)].map((_, idx) => (
                <button
                    key={idx}
                    className={`px-3 py-1 border rounded ${
                        currentPage === idx + 1 ? "bg-blue-500 text-white" : ""
                    }`}
                    onClick={() => setCurrentPage(idx + 1)}
                >
                    {idx + 1}
                </button>
            ))}
            <button
                className="px-3 py-1 border rounded-xl disabled:opacity-50"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
            >
                Next
            </button>
        </div>
    );
};

export default Pagination;
