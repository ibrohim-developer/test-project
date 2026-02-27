import React from "react";

export type Column<T, K extends keyof T> = {
    readonly key: K;
    readonly title: string;
    readonly render?: (value: T[K], row: T) => React.ReactNode;
};

export type TableProps<T> = {
    data: T[];
    columns: readonly Column<T, keyof T>[] | Column<T, keyof T>[];
};

export function Table<T>({ data, columns }: TableProps<T>) {
    return (
        <table className="min-w-full border border-gray-300">
            <thead className="bg-gray-100">
                <tr>
                    {columns.map((col) => (
                        <th
                            key={String(col.key)}
                            className="border p-2 text-left"
                        >
                            {col.title}
                        </th>
                    ))}
                </tr>
            </thead>

            <tbody>
                {data.map((row, rowIndex) => (
                    <tr key={rowIndex} className="hover:bg-gray-50">
                        {columns.map((col) => {
                            const value = row[col.key];
                            return (
                                <td key={String(col.key)} className="border p-2">
                                    {col.render
                                        ? col.render(value, row)
                                        : String(value)}
                                </td>
                            );
                        })}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}