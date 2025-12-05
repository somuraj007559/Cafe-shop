// src/Menu/MenuList.tsx
import React from "react";
import type { MenuItem } from "../Pages/page";

type MenuListProps = {
  items: MenuItem[];
  onDelete: (id: number) => void;
};

export const MenuList: React.FC<MenuListProps> = ({ items, onDelete }) => {
  return (
    <div className="mt-6 overflow-x-auto rounded-lg shadow-md border border-cyan-200 w-[98%] mx-auto">
      <table className="min-w-full divide-y divide-cyan-200">
        <thead className="bg-linear-to-r from-cyan-700 to-indigo-700">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">Name</th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">Category</th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">Price (Sale)</th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">Available</th>
            <th className="px-4 py-3 text-left text-xs font-semibold text-white uppercase tracking-wider">Variants</th>
            <th className="px-4 py-3 text-right text-xs font-semibold text-white uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-cyan-100">
          {items.map((item) => (
            <tr key={item.id} className="hover:bg-cyan-50">
              <td className="px-4 py-3 text-sm text-gray-900">{item.name}</td>
              <td className="px-4 py-3 text-sm text-gray-700">{item.category}</td>
              <td className="px-4 py-3 text-sm text-indigo-700 font-medium">{item.price.sale}</td>
              <td className="px-4 py-3 text-sm">
                <span
                  className={
                    item.available
                      ? "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-cyan-100 text-cyan-800"
                      : "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-600"
                  }
                >
                  {item.available ? "Yes" : "No"}
                </span>
              </td>
              <td className="px-4 py-3 text-sm text-gray-700">
                {item.variants?.length
                  ? item.variants.map((v) => (
                      <span
                        key={v.name + v.price}
                        className="inline-flex items-center gap-1 mr-2 mb-1 px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 text-xs"
                      >
                        <span className="font-medium">{v.name}</span>
                        <span className="opacity-80">({v.price})</span>
                      </span>
                    ))
                  : <span className="text-gray-400">—</span>}
              </td>
              <td className="px-4 py-3 text-sm text-right">
                <button
                  className="bg-red-500 hover:bg-red-600 cursor-pointer text-white px-3 py-1.5 rounded-md text-sm transition-colors"
                  onClick={() => onDelete(item.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {items.length === 0 && (
            <tr>
              <td colSpan={6} className="px-4 py-6 text-center text-gray-500">No menu items</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};
