"use client";

import { useEffect, useState } from "react";
import { fetchUsers } from "@/lib/api";
import { User } from "@/types/user";
import { Table, Column } from "@/components/Table";

export default function HomePage() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUsers().then((data) => {
            setUsers(data);
            setLoading(false);
        });
    }, []);

    const columns: Column<User, keyof User>[] = [
        { key: "id", title: "ID" },
        { key: "name", title: "Name" },
        { key: "email", title: "Email" },
        {
            key: "role",
            title: "Role",
            render: (value: any) => (
                <span
                    className={`px-2 py-1 rounded text-white text-sm ${value === "admin" ? "bg-red-500" : "bg-blue-500"
                        }`}
                >
                    {String(value)}
                </span>
            ),
        },
    ];

    if (loading) return <div className="p-6">Loading...</div>;

    return (
        <main className="p-6">
            <h1 className="text-2xl font-bold mb-4">Users Table</h1>
            <Table<User> data={users} columns={columns} />
        </main>
    );
}