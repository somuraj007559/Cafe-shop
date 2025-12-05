import React, { useEffect, useMemo, useState } from "react";
import { FaPlus, FaTrash, FaEdit } from "react-icons/fa";

type Bill = {
    id: string;
    customer: string;
    amount: number;
    date: string; // ISO date
    status: "Paid" | "Pending" | "Overdue";
};

const STORAGE_KEY = "bills";

const formatCurrency = (n: number) => `$${n.toFixed(2)}`;

const Billing: React.FC = () => {
    const [bills, setBills] = useState<Bill[]>(() => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch {
            return [];
        }
    });

    // UI state
    const [query, setQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState<string>("All");
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState<Bill | null>(null);

    // form state
    const [form, setForm] = useState({ id: "", customer: "", amount: "", date: "", status: "Pending" });

    // persist
    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(bills));
    }, [bills]);

    const totals = useMemo(() => {
        const total = bills.reduce((s, b) => s + b.amount, 0);
        const paid = bills.filter((b) => b.status === "Paid").reduce((s, b) => s + b.amount, 0);
        const pending = bills.filter((b) => b.status === "Pending").reduce((s, b) => s + b.amount, 0);
        return { total, paid, pending };
    }, [bills]);

    const filtered = useMemo(() => {
        return bills
            .filter((b) => (statusFilter === "All" ? true : b.status === statusFilter))
            .filter((b) => {
                const q = query.trim().toLowerCase();
                if (!q) return true;
                return (
                    b.id.toLowerCase().includes(q) ||
                    b.customer.toLowerCase().includes(q) ||
                    b.date.toLowerCase().includes(q)
                );
            })
            .sort((a, z) => (a.date > z.date ? -1 : 1));
    }, [bills, query, statusFilter]);

    function resetForm() {
        setForm({ id: "", customer: "", amount: "", date: "", status: "Pending" });
        setEditing(null);
    }

    function openAdd() {
        resetForm();
        setShowModal(true);
    }

    function openEdit(b: Bill) {
        setEditing(b);
        setForm({ id: b.id, customer: b.customer, amount: String(b.amount), date: b.date, status: b.status });
        setShowModal(true);
    }

    function save() {
        const { id, customer, amount, date, status } = form;
        if (!id || !customer || !amount || !date) {
            alert("Please fill all fields");
            return;
        }
        const amt = Number(amount);
        if (Number.isNaN(amt)) {
            alert("Amount must be a number");
            return;
        }

        const newBill: Bill = { id, customer, amount: amt, date, status: status as Bill["status"] };

        if (editing) {
            setBills((s) => s.map((b) => (b.id === editing.id ? newBill : b)));
        } else {
            // avoid duplicate id
            setBills((s) => [newBill, ...s.filter((b) => b.id !== id)]);
        }

        setShowModal(false);
        resetForm();
    }

    function remove(id: string) {
        if (!confirm("Delete this invoice?")) return;
        setBills((s) => s.filter((b) => b.id !== id));
    }

    return (
        <div className="p-2">
            <div className="max-w-12xl mx-auto bg-white rounded-lg shadow-md overflow-hidden">
                <div className="flex items-center justify-between p-6 border-b">
                    <div>
                        <h1 className="text-2xl font-semibold text-gray-800">Billing</h1>
                        <p className="text-sm text-gray-500">Manage invoices, track payments and totals</p>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="text-sm text-right">
                            <div className="text-gray-500">Total</div>
                            <div className="font-semibold text-lg">{formatCurrency(totals.total)}</div>
                        </div>
                        <button
                            onClick={openAdd}
                            className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-500"
                        >
                            <FaPlus /> New Invoice
                        </button>
                    </div>
                </div>

                <div className="p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                        <div className="flex items-center gap-2">
                            <input
                                placeholder="Search by invoice, customer or date"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                className="border px-3 py-2 rounded-md w-64"
                            />

                            <select
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                                className="border px-3 py-2 rounded-md"
                            >
                                <option>All</option>
                                <option>Paid</option>
                                <option>Pending</option>
                                <option>Overdue</option>
                            </select>
                        </div>

                        <div className="text-sm text-gray-600">Showing {filtered.length} of {bills.length} invoices</div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="text-sm text-gray-600 border-b">
                                <tr>
                                    <th className="py-3 px-4">Invoice</th>
                                    <th className="py-3 px-4">Customer</th>
                                    <th className="py-3 px-4">Amount</th>
                                    <th className="py-3 px-4">Date</th>
                                    <th className="py-3 px-4">Status</th>
                                    <th className="py-3 px-4">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y">
                                {filtered.map((b) => (
                                    <tr key={b.id} className="hover:bg-gray-50">
                                        <td className="py-3 px-4 font-medium">{b.id}</td>
                                        <td className="py-3 px-4">{b.customer}</td>
                                        <td className="py-3 px-4">{formatCurrency(b.amount)}</td>
                                        <td className="py-3 px-4">{b.date}</td>
                                        <td className="py-3 px-4">
                                            <span
                                                className={`px-3 py-1 rounded-full text-sm font-medium ${b.status === "Paid" ? "bg-green-100 text-green-700" : b.status === "Pending" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-700"
                                                    }`}
                                            >
                                                {b.status}
                                            </span>
                                        </td>
                                        <td className="py-3 px-4">
                                            <div className="flex items-center gap-2">
                                                <button
                                                    onClick={() => openEdit(b)}
                                                    className="text-blue-600 hover:text-blue-800"
                                                    title="Edit"
                                                >
                                                    <FaEdit />
                                                </button>
                                                <button
                                                    onClick={() => remove(b.id)}
                                                    className="text-red-600 hover:text-red-800"
                                                    title="Delete"
                                                >
                                                    <FaTrash />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {filtered.length === 0 && (
                                    <tr>
                                        <td colSpan={6} className="py-6 px-4 text-center text-gray-500">
                                            No invoices found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                    <div className="bg-white rounded-md shadow-lg w-full max-w-md p-6">
                        <h2 className="text-lg font-semibold mb-4">{editing ? "Edit Invoice" : "New Invoice"}</h2>

                        <div className="space-y-3">
                            <input
                                placeholder="Invoice ID"
                                value={form.id}
                                onChange={(e) => setForm({ ...form, id: e.target.value })}
                                className="w-full border px-3 py-2 rounded-md"
                            />
                            <input
                                placeholder="Customer name"
                                value={form.customer}
                                onChange={(e) => setForm({ ...form, customer: e.target.value })}
                                className="w-full border px-3 py-2 rounded-md"
                            />
                            <input
                                placeholder="Amount"
                                value={form.amount}
                                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                                className="w-full border px-3 py-2 rounded-md"
                            />
                            <input
                                type="date"
                                value={form.date}
                                onChange={(e) => setForm({ ...form, date: e.target.value })}
                                className="w-full border px-3 py-2 rounded-md"
                            />

                            <select
                                value={form.status}
                                onChange={(e) => setForm({ ...form, status: e.target.value })}
                                className="w-full border px-3 py-2 rounded-md"
                            >
                                <option>Pending</option>
                                <option>Paid</option>
                                <option>Overdue</option>
                            </select>
                        </div>

                        <div className="mt-4 flex justify-end gap-3">
                            <button onClick={() => setShowModal(false)} className="px-4 py-2 rounded-md border">Cancel</button>
                            <button onClick={save} className="px-4 py-2 rounded-md bg-blue-600 text-white">Save</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Billing;
