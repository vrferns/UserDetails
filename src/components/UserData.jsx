import React, { useEffect, useState } from "react";
import Header from "./header.jsx";
import Row from "./row.jsx";
import Pagination from "./pagination.jsx";

const UserData = () => {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [currentPage, setCurrentPage] = useState(1);
    const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
    const [selectedRows, setSelectedRows] = useState([]);
    const rowsPerPage = 3;

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res) => res.json())
            .then((data) => {
                const updated = data.map((user) => ({
                    ...user,
                    status: Math.random() > 0.5 ? "Active" : "Inactive",
                }));
                setUsers(updated);
            });
    }, []);

    // --- Sorting ---
    const sortedUsers = React.useMemo(() => {
        let sortableUsers = [...users];
        if (sortConfig.key) {
            sortableUsers.sort((a, b) => {
                const aVal = a[sortConfig.key].toLowerCase();
                const bVal = b[sortConfig.key].toLowerCase();
                if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
                if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
                return 0;
            });
        }
        return sortableUsers;
    }, [users, sortConfig]);

    const handleSort = (key) => {
        let direction = "asc";
        if (sortConfig.key === key && sortConfig.direction === "asc") {
            direction = "desc";
        }
        setSortConfig({ key, direction });
    };

    // --- Filter + Search ---
    const filteredUsers = sortedUsers.filter((user) => {
        const matchesSearch =
            user.name.toLowerCase().includes(search.toLowerCase()) ||
            user.email.toLowerCase().includes(search.toLowerCase());
        const matchesStatus =
            statusFilter === "All" || user.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    // --- Pagination ---
    const indexOfLast = currentPage * rowsPerPage;
    const indexOfFirst = indexOfLast - rowsPerPage;
    const currentUsers = filteredUsers.slice(indexOfFirst, indexOfLast);

    // --- Selection Logic ---
    const toggleSelectAll = () => {
        if (selectedRows.length === currentUsers.length) {
            setSelectedRows([]);
        } else {
            setSelectedRows(currentUsers.map((u) => u.id));
        }
    };

    const toggleRowSelection = (id) => {
        if (selectedRows.includes(id)) {
            setSelectedRows(selectedRows.filter((rowId) => rowId !== id));
        } else {
            setSelectedRows([...selectedRows, id]);
        }
    };

    return (
        <div className="p-4 md:p-6">
            <h1 className="text-xl md:text-4xl font-semibold font-serif mb-5 text-center md:text-left">User Details</h1>

            {/* Search + Filter */}
            <Header
                search={search}
                setSearch={setSearch}
                statusFilter={statusFilter}
                setStatusFilter={setStatusFilter}
                users={filteredUsers}
                selectedRows={selectedRows}
                setSelectedRows={setSelectedRows}
            />

            {/* Table */}
            <div className="hidden md:block overflow-x-auto">
                {sortConfig.key && (
                        <div className="mb-4 px-3 text-center bg-gray-50 py-2">
                            <button
                                onClick={() => setSortConfig({ key: null, direction: "asc" })}
                                className="px-3 py-1 text-sm text-white bg-blue-600 rounded-2xl hover:bg-gray-400"
                            >
                                Clear Sorting
                            </button>
                        </div>

                )}
                <table className="min-w-full border border-gray-300 rounded-lg">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="border px-4 py-2">
                                <input
                                    type="checkbox"
                                    onChange={toggleSelectAll}
                                    checked={
                                        selectedRows.length === currentUsers.length &&
                                        currentUsers.length > 0
                                    }
                                />
                            </th>
                            <th className="border px-4 py-2">ID</th>
                            <th
                            className="border px-4 py-2 cursor-pointer"
                            onClick={() => handleSort("name")}
                            >
                            Name {sortConfig.key === "name" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
                            </th>
                            <th
                                className="border px-4 py-2 cursor-pointer"
                                onClick={() => handleSort("email")}
                            >
                            Email {sortConfig.key === "email" ? (sortConfig.direction === "asc" ? "▲" : "▼") : ""}
                            </th>
                            <th className="border px-4 py-2">Status</th>
                            <th className="border px-4 py-2">Actions</th>
                        </tr>


                    </thead>
                    <tbody>
                    {currentUsers.map((user) => (
                        <Row
                            key={user.id}
                            user={user}
                            users={users}
                            setUsers={setUsers}
                            isSelected={selectedRows.includes(user.id)}
                            toggleRowSelection={toggleRowSelection}
                        />
                    ))}
                    </tbody>
                </table>
            </div>

            {/* ✅ Mobile Card View */}
            <div className="block md:hidden space-y-3">
                <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                        <label className="text-sm font-medium text-gray-700">Sort by:</label>

                        <select
                            value={sortConfig.key || ""}
                            onChange={(e) => {
                                const key = e.target.value;
                                if (!key) {
                                    setSortConfig({ key: null, direction: "asc" });
                                } else {
                                    setSortConfig((prev) =>
                                        prev.key === key ? prev : { key, direction: "asc" }
                                    );
                                }
                            }}
                            className="border rounded px-2 py-1 text-sm"
                        >
                            <option value="">Default</option>
                            <option value="name">Name</option>
                            <option value="email">Email</option>
                        </select>

                        {/* Direction toggle */}
                        <button
                            type="button"
                            onClick={() => {
                                // No-op if no field selected
                                if (!sortConfig.key) return;
                                setSortConfig((prev) => ({
                                    key: prev.key,
                                    direction: prev.direction === "asc" ? "desc" : "asc",
                                }));
                            }}
                            disabled={!sortConfig.key}
                            className={`px-2 py-1 border rounded text-sm ${!sortConfig.key ? "opacity-50 cursor-not-allowed" : ""}`}
                            aria-label="Toggle sort direction"
                        >
                            {sortConfig.direction === "asc" ? "▲" : "▼"}
                        </button>
                    </div>
                    {/* clear sort */}
                    <button
                        onClick={() => setSortConfig({ key: null, direction: "asc" })}
                        className="px-3 py-1 text-sm text-white bg-blue-600 rounded-2xl hover:bg-gray-400"
                    >
                        Clear Sorting
                    </button>
                </div>


            {currentUsers.map((user) => (
                <Row
                    key={user.id}
                    user={user}
                    users={users}
                    setUsers={setUsers}
                    isSelected={selectedRows.includes(user.id)}
                    toggleRowSelection={toggleRowSelection}
                    isCardView
                />
            ))}
        </div>

    {/* Pagination */}
    <Pagination
        totalRecords={filteredUsers.length}
        rowsPerPage={rowsPerPage}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
    />

    {/* Show selected rows */}
    <div className="mt-4">
        <p className="text-sm text-gray-600">
            Selected Rows: {selectedRows.join(", ") || "None"}
        </p>
    </div>
</div>
);
};

export default UserData;
