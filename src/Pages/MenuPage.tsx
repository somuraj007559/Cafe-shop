import React, { useState } from "react";
import { MenuForm } from "../Menu/MenuForm";
import { MenuList } from "../Menu/MenuList";

// Fixed type import and removed unused Variant

import type { MenuItem } from "./page";

export const MenuPage: React.FC = () => {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  const addItem = (item: MenuItem) => setMenuItems([...menuItems, item]);
  const deleteItem = (id: number) => setMenuItems(menuItems.filter(item => item.id !== id));

  return (
    <div style={{ padding: 20 }}>
      <MenuForm onSubmit={addItem} />
      <MenuList items={menuItems} onDelete={deleteItem} />
    </div>
  );
};




// import React, { useState } from "react";
// // Updated import path/types to fix type import error
// import type { MenuItem, Variant } from "../Pages/page";

// type MenuFormProps = {
//   onSubmit: (item: MenuItem) => void;
//   initialData?: MenuItem;
// };

// export const MenuForm: React.FC<MenuFormProps> = ({ onSubmit, initialData }) => {
//   const [name, setName] = useState(initialData?.name || "");
//   const [category, setCategory] = useState(initialData?.category || "");
//   const [cost, setCost] = useState(initialData?.price?.cost || 0);
//   const [sale, setSale] = useState(initialData?.price?.sale || 0);
//   const [discount, setDiscount] = useState(initialData?.price?.discount || 0);
//   const [available, setAvailable] = useState(initialData?.available ?? true);
//   const [hsn, setHsn] = useState(initialData?.hsn || "");
//   const [tax, setTax] = useState(initialData?.tax || 0);
//   const [variants, setVariants] = useState<Variant[]>(initialData?.variants || []);

//   const addVariant = () => setVariants([...variants, { name: "", price: 0 }]);
//   // Narrowed types for variant update for better safety
//   const updateVariant = (
//     index: number,
//     key: "name" | "price",
//     value: string | number
//   ) => {
//     const newVariants = [...variants];
//     if (key === "name") {
//       newVariants[index].name = String(value);
//     } else {
//       newVariants[index].price = Number(value);
//     }
//     setVariants(newVariants);
//   };

//   const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     const newItem: MenuItem = {
//       id: initialData?.id || Date.now(),
//       name,
//       category,
//       price: { cost, sale, discount },
//       variants,
//       available,
//       hsn,
//       tax,
//     };
//     onSubmit(newItem);

//     if (!initialData) {
//       setName(""); setCategory(""); setCost(0); setSale(0);
//       setDiscount(0); setAvailable(true); setHsn(""); setTax(0);
//       setVariants([]);
//     }
//   };

//   return (
//     <div>
//       <div className="bg-indigo-600 text-white p-6 rounded-md shadow-md">
//     <form className="bg-gray-100 text-black p-6 rounded-md shadow-md" onSubmit={handleSubmit} style={{ border: "1px solid gray", padding: 10, marginBottom: 20 }}>
//       <h2 className="text-2xl font-bold">{initialData ? "Edit Item" : "Add Menu Item"}</h2>

//       <div className="mb-4 mt-4 flex flex-wrap gap-4"> 
//       <input className="border px-4 py-2 w-1/6" placeholder="Item Name" value={name} onChange={e => setName(e.target.value)} />

//       <select className="border px-4 py-2 w-1/6" value={category} onChange={e => setCategory(e.target.value)}>
//         <option value="">Select Category</option>
//         <option value="Starters">Starters</option>
//         <option value="Main Course">Main Course</option>
//         <option value="Beverages">Beverages</option>
//         <option value="Desserts">Desserts</option>
//       </select>

//       <input className="border px-4 py-2 w-1/6" type="number" placeholder="Cost Price" value={cost} onChange={e => setCost(Number(e.target.value))} />
//       <input className="border px-4 py-2 w-1/6" type="number" placeholder="Sale Price" value={sale} onChange={e => setSale(Number(e.target.value))} />
//       <input className="border px-4 py-2 w-1/6" type="number" placeholder="Discount" value={discount} onChange={e => setDiscount(Number(e.target.value))} />


//       <input className="border px-4 py-2 w-1/6" placeholder="HSN" value={hsn} onChange={e => setHsn(e.target.value)} />
//       <input className="border px-4 py-2 w-1/6" type="number" placeholder="Tax %" value={tax} onChange={e => setTax(Number(e.target.value))} /> 

//       <label>
//         <input  type="checkbox" checked={available} onChange={() => setAvailable(!available)} /> Available
//       </label>
//             </div>

// <div>
//       <h4 className="text-lg font-bold">Variants</h4>
//       {variants.map((v, idx) => (
//         <div key={idx}>
//           <input className="border px-4 py-2 mt-2  " placeholder="Variant Name" value={v.name} onChange={e => updateVariant(idx, "name", e.target.value)} />
//           <input className="border px-4 py-2 mt-2" type="number" placeholder="Variant Price" value={v.price} onChange={e => updateVariant(idx, "price", Number(e.target.value))} />
//         </div>
//       ))}
//       <button className="bg-black text-white mt-2 hover:text-black hover:bg-blue-400 p-2 rounded-md transform transition duration-300 cursor-pointer" type="button" onClick={addVariant}>Add Variant</button>
//       <button className="bg-black text-white mt-2 hover:text-black hover:bg-blue-400 p-2 rounded-md transform transition duration-300 cursor-pointer" type="submit">{initialData ? "Update Item" : "Add Item"}</button>
//       </div>
//     </form>
//     </div>
//       </div>

//   );
// };
