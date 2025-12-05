import type { OrderItem, Table } from "./Types";
import { useState } from "react";

interface Props {
    table: Table;
    items: OrderItem[];
    onAdd: (item: OrderItem) => void;
    onUpdate: (id: string, qty: number) => void;
    onRemove: (id: string) => void;
}

const TableOrders = ({ table, items, onAdd, onUpdate, onRemove }: Props) => {
    const [form, setForm] = useState({ name: "", qty: 1, price: 0 });

    const subtotal = items.reduce((s, it) => s + it.qty * it.price, 0);

    function add() {
        if (!form.name || form.qty <= 0 || form.price <= 0) return alert("Enter name, qty and price");
        const newItem: OrderItem = { id: String(Date.now()), name: form.name, qty: form.qty, price: form.price };
        onAdd(newItem);
        setForm({ name: "", qty: 1, price: 0 });
    }

    return (
        <div className="p-4 border-l h-full bg-gray-50">
            <h2 className="text-lg font-semibold mb-3">{table.number} — Orders</h2>

            <div className="mb-4">
                <div className="space-y-2">
                    {items.map((it) => (
                        <div key={it.id} className="flex items-center justify-between bg-white p-2 rounded shadow-sm">
                            <div>
                                <div className="font-medium">{it.name}</div>
                                <div className="text-sm text-gray-500">{it.qty} × ${it.price.toFixed(2)}</div>
                            </div>
                            <div className="flex items-center gap-2">
                                <input
                                    type="number"
                                    min={1}
                                    value={it.qty}
                                    onChange={(e) => onUpdate(it.id, Number(e.target.value))}
                                    className="w-16 border px-2 py-1 rounded"
                                />
                                <button onClick={() => onRemove(it.id)} className="text-red-600">Remove</button>
                            </div>
                        </div>
                    ))}
                    {items.length === 0 && <div className="text-sm text-gray-500">No items for this table.</div>}
                </div>
            </div>

            <div className="mb-4">
                <div className="text-sm text-gray-600">Add item</div>
                <div className="flex gap-2 mt-2">
                    <input placeholder="Name" value={form.name} onChange={e => setForm(s => ({ ...s, name: e.target.value }))} className="border px-2 py-1 rounded flex-1" />
                    <input type="number" min={1} value={form.qty} onChange={e => setForm(s => ({ ...s, qty: Number(e.target.value) }))} className="w-20 border px-2 py-1 rounded" />
                    <input type="number" min={0} step="0.01" value={form.price} onChange={e => setForm(s => ({ ...s, price: Number(e.target.value) }))} className="w-24 border px-2 py-1 rounded" />
                    <button onClick={add} className="bg-blue-600 text-white px-3 py-1 rounded">Add</button>
                </div>
            </div>

            <div className="mt-auto pt-4 border-t">
                <div className="flex justify-between text-sm text-gray-600">
                    <div>Subtotal</div>
                    <div>${subtotal.toFixed(2)}</div>
                </div>
                <div className="flex justify-between text-lg font-semibold mt-2">
                    <div>Total</div>
                    <div>${subtotal.toFixed(2)}</div>
                </div>
            </div>
        </div>
    );
};

export default TableOrders;
