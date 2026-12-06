import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FiMenu, FiX, FiGrid, FiShoppingBag, FiCalendar, FiUser, FiEdit,
  FiColumns, FiSettings, FiPieChart, FiLayers, FiLogIn, FiLogOut,
} from "react-icons/fi";
import logo from "./logo.svg";

const menuItems = [
  { label: "Dashboard", icon: FiGrid, to: "/Layout" },
  { label: "eCommerce", icon: FiShoppingBag, to: "/ecommerce" },
  { label: "Calendar", icon: FiCalendar, to: "/Calender" },
  { label: "Profile", icon: FiUser, to: "/profile" },
  { label: "Forms", icon: FiEdit, to: "/forms" },
  { label: "Tables", icon: FiColumns, to: "/tables" },
  { label: "Settings", icon: FiSettings, to: "/settings" },
];

const otherItems = [
  { label: "Chart", icon: FiPieChart, to: "/charts" },
  { label: "UI Elements", icon: FiLayers, to: "/ui-elements" },
  { label: "Authentication", icon: FiLogIn, to: "/auth" },
];

const NavSection = ({ title, items, onNavigate }) => (
  <div className="mt-3 first:mt-2">
    <h2 className="px-4 pb-1.5 text-xs font-semibold uppercase tracking-wider text-gray-400">
      {title}
    </h2>
    <nav className="flex flex-col px-2">
      {items.map(({ label, icon: Icon, to }) => (
        <NavLink
          key={label}
          to={to}
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-md px-2.5 py-2 text-sm transition-colors hover:bg-white/10 hover:text-white ${
              isActive ? "bg-white/10 text-white" : "text-gray-200"
            }`
          }
        >
          <Icon className="h-4 w-4 shrink-0" />
          <span className="truncate">{label}</span>
        </NavLink>
      ))}
    </nav>
  </div>
);

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <>
      <button
        onClick={() => setIsOpen((o) => !o)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        className="fixed left-3 top-2 z-50 rounded-md bg-blue-500 p-2 text-white shadow-md lg:hidden"
      >
        {isOpen ? <FiX size={18} /> : <FiMenu size={18} />}
      </button>

      {isOpen && (
        <div onClick={close} className="fixed inset-0 z-30 bg-black/50 lg:hidden" />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-56 shrink-0 flex-col overflow-y-auto bg-[#1c2333] text-white
          transition-transform duration-300
          lg:sticky lg:top-0 lg:h-screen lg:w-52 lg:translate-x-0 xl:w-56
          ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Header: logo links home */}
        <Link
          to="/Layout"
          onClick={close}
          className="flex h-12 shrink-0 items-center border-b border-white/10 pl-14 pr-4 lg:pl-4"
        >
          <img src={logo} alt="logo" className="h-7 w-auto" />
        </Link>

        <NavSection title="Menu" items={menuItems} onNavigate={close} />
        <NavSection title="Others" items={otherItems} onNavigate={close} />

        {/* Footer pinned to the bottom */}
        <div className="mt-auto border-t border-white/10 p-3">
          <div className="flex items-center gap-3 rounded-md bg-white/5 p-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-500 text-xs font-semibold">
              TA
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">Thomas Anree</p>
              <p className="truncate text-xs text-gray-400">UX Designer</p>
            </div>
          </div>
          <Link
            to="/auth"
            onClick={close}
            className="mt-2 flex items-center gap-3 rounded-md px-2.5 py-2.5 text-sm text-gray-300 transition-colors hover:bg-white/10 hover:text-white"
          >
            <FiLogOut className="h-4 w-4" />
            Log out
          </Link>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;