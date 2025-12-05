import { useState } from "react";
import TableCard from "./TableCard";
import TableOrders from "./TableOrders";
import type { Table, OrderItem, TableOrders as TableOrdersType } from "./Types";

const TableList = () => {
    const [tables] = useState<Table[]>([
        { id: 1, number: "Table 1", seats: 4, status: "available" },
        { id: 2, number: "Table 2", seats: 2, status: "available" },
        { id: 3, number: "Table 3", seats: 6, status: "available" },
        { id: 4, number: "Table 4", seats: 4, status: "available" },
    ]);

    // per-table orders
    const [orders, setOrders] = useState<TableOrdersType>(() => {
        const init: TableOrdersType = {};
        tables.forEach(t => init[t.id] = []);
        return init;
    });

    const [selected, setSelected] = useState<Table | null>(null);

    function handleAdd(tableId: number, item: OrderItem) {
        setOrders(prev => ({ ...prev, [tableId]: [...(prev[tableId] || []), item] }));
    }

    function handleUpdate(tableId: number, id: string, qty: number) {
        setOrders(prev => ({ ...prev, [tableId]: (prev[tableId] || []).map(it => it.id === id ? { ...it, qty: Math.max(1, qty) } : it) }));
    }

    function handleRemove(tableId: number, id: string) {
        setOrders(prev => ({ ...prev, [tableId]: (prev[tableId] || []).filter(it => it.id !== id) }));
    }

    return (
        <div className="p-5 flex gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 flex-1">
                {tables.map((table) => (
                    <TableCard
                        key={table.id}
                        table={table}
                        onClick={() => setSelected(table)}
                    />
                ))}
            </div>

            <div className="w-96">
                {selected ? (
                    <TableOrders
                        table={selected}
                        items={orders[selected.id] || []}
                        onAdd={(item) => handleAdd(selected.id, item)}
                        onUpdate={(id, qty) => handleUpdate(selected.id, id, qty)}
                        onRemove={(id) => handleRemove(selected.id, id)}
                    />
                ) : (
                    <div className="p-4 bg-white rounded shadow text-center text-gray-600">Select a table to manage orders</div>
                )}
            </div>
        </div>
    );
};

export default TableList;
