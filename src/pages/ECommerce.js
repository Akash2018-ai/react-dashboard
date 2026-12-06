import React from "react";
import { FiDollarSign, FiShoppingCart, FiPackage, FiUsers, FiPlus } from "react-icons/fi";
import PageShell, { Panel } from "../components/PageShell";

const stats = [
  { icon: FiDollarSign, value: "$84.2K", label: "Total Revenue", change: "+4.35%" },
  { icon: FiShoppingCart, value: "1,284", label: "Orders", change: "+2.59%" },
  { icon: FiPackage, value: "2,450", label: "Products", change: "+0.43%" },
  { icon: FiUsers, value: "3,456", label: "Customers", change: "+0.95%" },
];

const products = [
  { name: "Wireless Headphones", category: "Audio", price: "$129", stock: 42, status: "In stock" },
  { name: "Smart Watch Series 5", category: "Wearables", price: "$249", stock: 8, status: "Low stock" },
  { name: "Mechanical Keyboard", category: "Accessories", price: "$89", stock: 0, status: "Out of stock" },
  { name: "4K Monitor 27\"", category: "Displays", price: "$329", stock: 17, status: "In stock" },
  { name: "USB-C Hub", category: "Accessories", price: "$39", stock: 120, status: "In stock" },
];

const orders = [
  { id: "#10231", customer: "David Helio", total: "$249.00", status: "Paid" },
  { id: "#10232", customer: "Henry Fisher", total: "$89.00", status: "Pending" },
  { id: "#10233", customer: "Jane Doe", total: "$329.00", status: "Paid" },
  { id: "#10234", customer: "John Doe", total: "$39.00", status: "Refunded" },
];

const badge = {
  "In stock": "bg-green-100 text-green-700",
  "Low stock": "bg-yellow-100 text-yellow-700",
  "Out of stock": "bg-red-100 text-red-700",
  Paid: "bg-green-100 text-green-700",
  Pending: "bg-yellow-100 text-yellow-700",
  Refunded: "bg-gray-200 text-gray-700",
};

const Badge = ({ text }) => (
  <span className={`whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ${badge[text]}`}>
    {text}
  </span>
);

/* [header label, extra classes that hide the column on small screens] */
const columns = [
  ["Product", ""],
  ["Category", "hidden md:table-cell"],
  ["Price", ""],
  ["Stock", "hidden sm:table-cell"],
  ["Status", ""],
];

const ECommerce = () => (
  <PageShell
    title="eCommerce"
    subtitle="Products, orders and store performance"
    actions={
      <button className="flex w-full items-center justify-center gap-1.5 rounded-md bg-blue-600 px-3 py-2 text-xs font-medium text-white hover:bg-blue-700 sm:w-auto sm:py-1.5">
        <FiPlus className="h-4 w-4" /> Add product
      </button>
    }
  >
    {/* KPI cards */}
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {stats.map(({ icon: Icon, value, label, change }) => (
        <div key={label} className="rounded-lg border border-gray-200 bg-white p-3 shadow-sm sm:p-4">
          <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-indigo-700 sm:mb-3 sm:h-9 sm:w-9">
            <Icon className="h-4 w-4" />
          </div>
          <p className="text-lg font-semibold leading-tight text-gray-900 sm:text-xl">{value}</p>
          <div className="mt-1 flex flex-wrap items-center justify-between gap-x-2 text-xs">
            <span className="text-gray-500">{label}</span>
            <span className="font-medium text-green-500">{change}</span>
          </div>
        </div>
      ))}
    </div>

    <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-12">
      {/* Products table */}
      <Panel title="Products" className="min-w-0 lg:col-span-8">
        <div className="-mx-3 overflow-x-auto sm:mx-0">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                {columns.map(([h, hide]) => (
                  <th key={h} className={`px-3 py-2 text-left font-medium ${hide}`}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.name} className="border-t border-gray-100">
                  <td className="px-3 py-2.5 text-gray-800">{p.name}</td>
                  <td className="hidden px-3 py-2.5 text-gray-600 md:table-cell">{p.category}</td>
                  <td className="px-3 py-2.5 text-gray-600">{p.price}</td>
                  <td className="hidden px-3 py-2.5 text-gray-600 sm:table-cell">{p.stock}</td>
                  <td className="px-3 py-2.5"><Badge text={p.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      {/* Recent orders */}
      <Panel title="Recent orders" className="min-w-0 lg:col-span-4">
        <ul className="divide-y divide-gray-100">
          {orders.map((o) => (
            <li key={o.id} className="flex items-center justify-between gap-3 py-2.5">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-gray-800">{o.customer}</p>
                <p className="truncate text-xs text-gray-500">{o.id} · {o.total}</p>
              </div>
              <Badge text={o.status} />
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  </PageShell>
);

export default ECommerce;