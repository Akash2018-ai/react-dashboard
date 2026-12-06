import React from "react";
import { FiSearch } from "react-icons/fi";
import Sidebar from "./SideBar";

/* Shared card used by every page */
export const Panel = ({ title, action, className = "", children }) => (
  <section className={`rounded-lg border border-gray-200 bg-white p-3 shadow-sm sm:p-4 ${className}`}>
    {(title || action) && (
      <div className="mb-3 flex items-center justify-between gap-2">
        {title && <h2 className="text-sm font-semibold text-gray-800 sm:text-base">{title}</h2>}
        {action}
      </div>
    )}
    {children}
  </section>
);

/* Shared layout: sidebar + top search bar + page title */
const PageShell = ({ title, subtitle, actions, children }) => (
  <div className="flex min-h-screen bg-gray-100">
    <Sidebar />
    <div className="min-w-0 flex-1">
      <header className="sticky top-0 z-20 flex h-12 items-center border-b border-gray-200 bg-white pl-14 pr-3 sm:pr-4 lg:pl-4">
        <FiSearch className="h-4 w-4 shrink-0 text-gray-500" />
        <input
          type="text"
          placeholder="Type to search..."
          className="ml-2 h-full w-full min-w-0 bg-transparent text-sm focus:outline-none"
        />
      </header>

      <main className="mx-auto w-full max-w-screen-2xl space-y-3 p-3 sm:space-y-4 sm:p-4 lg:p-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <h1 className="truncate text-lg font-semibold text-gray-900 sm:text-xl">{title}</h1>
            {subtitle && <p className="text-xs text-gray-500 sm:text-sm">{subtitle}</p>}
          </div>
          {actions && <div className="shrink-0">{actions}</div>}
        </div>
        {children}
      </main>
    </div>
  </div>
);

export default PageShell;