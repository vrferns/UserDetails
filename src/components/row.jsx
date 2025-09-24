import React from "react";

const Row = ({ user, users, setUsers, isSelected, toggleRowSelection, isCardView }) => {
    const handleDelete = () => {
        setUsers(users.filter((u) => u.id !== user.id));
    };

    const handleToggle = () => {
        setUsers(
            users.map((u) =>
                u.id === user.id
                    ? { ...u, status: u.status === "Active" ? "Inactive" : "Active" }
                    : u
            )
        );
    };

    if (isCardView) {
        return (
            <div className="border rounded-lg p-3 shadow-sm bg-white">
                <div className="flex items-start gap-2">
                    <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleRowSelection(user.id)}
                    />
                    <div className="flex flex-col w-full">
                        <p className="font-semibold">{user.name}</p>
                        <p className="text-sm text-gray-600 break-words">{user.email}</p>
                        <p className="text-sm">
                            Status: <span className="font-medium">{user.status}</span>
                        </p>
                        <div className="flex gap-2 mt-2">
                            <button className="px-2 py-1 text-xs bg-blue-500 text-white rounded" onClick={() => console.log("Edit:", user)}>
                                Edit
                            </button>
                            <button className="px-2 py-1 text-xs bg-red-500 text-white rounded" onClick={handleDelete}>
                                Delete
                            </button>
                            <button className="px-2 py-1 text-xs bg-green-500 text-white rounded" onClick={handleToggle}>
                                Toggle
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <tr className="hover:bg-gray-50">
            <td className="border px-4 py-2 text-center">
                <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => toggleRowSelection(user.id)}
                />
            </td>
            <td className="border px-4 py-2">{user.id}</td>
            <td className="border px-4 py-2">{user.name}</td>
            <td className="border px-4 py-2 break-words">{user.email}</td>
            <td className="border px-4 py-2">{user.status}</td>
            <td className="border px-4 py-2 space-x-2">
                <button className="px-2 py-1 bg-blue-500 text-white rounded" onClick={() => console.log("Edit:", user)}>
                    Edit
                </button>
                <button className="px-2 py-1 bg-red-500 text-white rounded" onClick={handleDelete}>
                    Delete
                </button>
                <button className="px-2 py-1 bg-green-500 text-white rounded" onClick={handleToggle}>
                    Toggle
                </button>
            </td>
        </tr>
    );
};

export default Row;
