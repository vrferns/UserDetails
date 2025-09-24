import React from "react";
import { exportToCSV, exportToExcel, exportToPDF } from "../utils/export.jsx";


const Header = ({ search, setSearch, statusFilter, setStatusFilter, users, selectedRows,setSelectedRows  }) => {

    const getExportData = () => {
        if (selectedRows.length > 0) {
            return users.filter((u) => selectedRows.includes(u.id));
        }
        return users;
    };

    return (

        <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-3 w-full focus-within:text-gray-600">
            {/* Search */}
            <input
                type="text"
                placeholder="Search by name or email "
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pr-3 pl-10 border-none ring-2 ring-gray-300 focus:ring-gray-500 focus:ring-2 px-3 py-2 font-semibold placeholder-gray-500 text-black rounded-2xl w-full md:w-1/3"
            />

            {/* Filter */}
            <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="pr-3 pl-10 border-none ring-2 ring-gray-300 focus:ring-gray-500 focus:ring-2 px-3 py-2 font-semibold placeholder-gray-500 text-black rounded-xl w-full md:w-1/3"
            >
                <option value="All">All</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
            </select>

            {/* Export */}
            <div className="flex gap-2 flex-wrap justify-center md:justify-end">
                <button
                    onClick={() => exportToCSV(getExportData())}
                    className="px-3 py-2 text-sm bg-gray-600 text-white rounded-2xl"
                >
                    CSV
                </button>
                <button
                    onClick={() => exportToExcel(getExportData())}
                    className="px-3 py-2 text-sm bg-green-600 text-white rounded-2xl"
                >
                    Excel
                </button>
                <button
                    onClick={() => exportToPDF(getExportData())}
                    className="px-3 py-2 text-sm bg-red-600 text-white rounded-2xl"
                >
                    PDF
                </button>
                {selectedRows.length > 0 && (
                    <button
                        onClick={() => setSelectedRows([])}
                        className="px-3 py-2 text-sm bg-orange-600 text-white rounded-2xl"
                    >
                        Deselect All
                    </button>
                )}
            </div>
        </div>
    );
};

export default Header;
