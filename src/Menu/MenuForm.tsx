import React, { useState } from "react";
// Updated import path/types to fix type import error
import type { MenuItem, Variant } from "../Pages/page";

type MenuFormProps = {
  onSubmit: (item: MenuItem) => void;
  initialData?: MenuItem;
};

export const MenuForm: React.FC<MenuFormProps> = ({ onSubmit, initialData }) => {
  const [name, setName] = useState(initialData?.name || "");
  const [category, setCategory] = useState(initialData?.category || "");
  const [cost, setCost] = useState(initialData?.price?.cost || 0);
  const [sale, setSale] = useState(initialData?.price?.sale || 0);
  const [discount, setDiscount] = useState(initialData?.price?.discount || 0);
  const [available, setAvailable] = useState(initialData?.available ?? true);
  const [hsn, setHsn] = useState(initialData?.hsn || "");
  const [tax, setTax] = useState(initialData?.tax || 0);
  const [variants, setVariants] = useState<Variant[]>(initialData?.variants || []);

  const addVariant = () => setVariants([...variants, { name: "", price: 0 }]);
  // Narrowed types for variant update for better safety
  const updateVariant = (
    index: number,
    key: "name" | "price",
    value: string | number
  ) => {
    const newVariants = [...variants];
    if (key === "name") {
      newVariants[index].name = String(value);
    } else {
      newVariants[index].price = Number(value);
    }
    setVariants(newVariants);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newItem: MenuItem = {
      id: initialData?.id || Date.now(),
      name,
      category,
      price: { cost, sale, discount },
      variants,
      available,
      hsn,
      tax,
    };
    onSubmit(newItem);

    if (!initialData) {
      setName(""); setCategory(""); setCost(0); setSale(0);
      setDiscount(0); setAvailable(true); setHsn(""); setTax(0);
      setVariants([]);
    }
  };

  return (
    <div className="p-4">
      <div className="bg-linear-to-r from-cyan-700 to-indigo-700 text-white p-6 rounded-lg shadow-lg">
        <form
          className="bg-white text-gray-900 p-6 rounded-lg shadow-md border border-cyan-200"
          onSubmit={handleSubmit}
        >
          <h2 className="text-2xl font-bold text-indigo-800">
            {initialData ? "Edit Item" : "Add Menu Item"}
          </h2>

          <div className="mb-4 mt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            <input
              className="border border-cyan-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 rounded px-4 py-2"
              placeholder="Item Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <select
              className="border border-cyan-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 rounded px-4 py-2"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option className="bg-indigo-200 hover:bg-blue-800" value="">Select Category</option>
              <option className="bg-indigo-200 hover:bg-blue-800" value="Starters">Starters</option>
              <option className="bg-indigo-200 hover:bg-blue-800" value="Main Course">Main Course</option>
              <option className="bg-indigo-200 hover:bg-blue-800" value="Beverages">Beverages</option>
              <option className="bg-indigo-200 hover:bg-blue-800" value="Desserts">Desserts</option>
            </select>

            <input
              className="border border-cyan-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 rounded px-4 py-2"
              type="number"
              placeholder="Cost Price"
              value={cost}
              onChange={(e) => setCost(Number(e.target.value))}
              required
            />
            <input
              className="border border-cyan-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 rounded px-4 py-2"
              type="number"
              placeholder="Sale Price"
              value={sale}
              onChange={(e) => setSale(Number(e.target.value))}
              required
            />
            <input
              className="border border-cyan-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 rounded px-4 py-2"
              type="number"
              placeholder="Discount"
              value={discount}
              onChange={(e) => setDiscount(Number(e.target.value))}
              required
            />

            <input
              className="border border-cyan-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 rounded px-4 py-2"
              placeholder="HSN"
              value={hsn}
              onChange={(e) => setHsn(e.target.value)}
              required
            />
            <input
              className="border border-cyan-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 rounded px-4 py-2"
              type="number"
              placeholder="Tax %"
              value={tax}
              onChange={(e) => setTax(Number(e.target.value))}
              required
            />

            <label className="inline-flex items-center gap-2 text-indigo-900 font-medium">
              <input
                type="checkbox"
                className="h-4 w-4 accent-cyan-600"
                checked={available}
                onChange={() => setAvailable(!available)}
              />
              Available
            </label>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-indigo-800">Variants</h4>
            {variants.map((v, idx) => (
              <div key={idx} className="flex flex-col sm:flex-row gap-3 mt-2">
                <input
                  className="border border-indigo-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 rounded px-4 py-2"
                  placeholder="Variant Name"
                  value={v.name}
                  onChange={(e) => updateVariant(idx, "name", e.target.value)}
                  required
                />
                <input
                  className="border border-indigo-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 rounded px-4 py-2"
                  type="number"
                  placeholder="Variant Price"
                  value={v.price}
                  onChange={(e) => updateVariant(idx, "price", Number(e.target.value))}
                  required
                />
              </div>
            ))}
            <div className="mt-3 flex gap-3">
              <button
                className="bg-cyan-700 hover:bg-cyan-900 transform transition-transform duration-300 cursor-pointer text-white px-4 py-2 rounded-md"
                type="button"
                onClick={addVariant}
              
              >
                Add Variant
              </button>
              <button
                className="bg-indigo-700 hover:bg-indigo-900 transform transition-transform duration-300 cursor-pointer text-white px-4 py-2 rounded-md"
                type="submit"
              >
                {initialData ? "Update Item" : "Add Item"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
