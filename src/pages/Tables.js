import React, { useMemo, useState } from "react";
import { FiSearch, FiChevronUp, FiChevronDown } from "react-icons/fi";
import PageShell, { Panel } from "../components/PageShell";

const rows = [
  { id: 1, name: "David Helio", email: "david@example.com", role: "Admin", status: "Active", joined: "2026-01-12" },
  { id: 2, name: "Henry Fisher", email: "henry@example.com", role: "Editor", status: "Active", joined: "2026-02-03" },
  { id: 3, name: "Jane Doe", email: "jane@example.com", role: "Viewer", status: "Inactive", joined: "2026-02-19" },
  { id: 4, name: "John Doe", email: "john@example.com", role: "Editor", status: "Active", joined: "2026-03-07" },
  { id: 5, name: "Maria Lopez", email: "maria@example.com", role: "Admin", status: "Inactive", joined: "2026-03-28" },
  { id: 6, name: "Ravi Kumar", email: "ravi@example.com", role: "Viewer", status: "Active", joined: "2026-04-15" },
  { id: 7, name: "Sara Khan", email: "sara@example.com", role: "Editor", status: "Active", joined: "2026-05-02" },
  { id: 8, name: "Tom Brown", email: "tom@example.com", role: "Viewer", status: "Inactive", joined: "2026-05-21" },
  { id: 9, name: "Anita Rao", email: "anita@example.com", role: "Admin", status: "Active", joined: "2026-06-09" },
  { id: 10, name: "Leo Park", email: "leo@example.com", role: "Viewer", status: "Active", joined: "2026-06-30" },
];

const PAGE_SIZE = 5;

/* [key, label, classes that hide the column on small screens] */
const columns = [
  ["name", "Name", ""],
  ["email", "Email", "hidden md:table-cell"],
  ["role", "Role", "hidden sm:table-cell"],
  ["status", "Status", ""],
  ["joined", "Joined", "hidden lg:table-cell"],
];

const Tables = () => {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState({ key: "name", dir: "asc" });
  const [page, setPage] = useState(1);

  const data = useMemo(() => {
    const q = query.toLowerCase();
    const filtered = rows.filter(
      (r) =>
        (status === "All" || r.status === status) &&
        (r.name.toLowerCase().includes(q) || r.email.toLowerCase().includes(q))
    );
    return [...filtered].sort((a, b) => {
      const c = String(a[sort.key]).localeCompare(String(b[sort.key]));
      return sort.dir === "asc" ? c : -c;
    });
  }, [query, status, sort]);

  const pages = Math.max(1, Math.ceil(data.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const visible = data.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const toggleSort = (key) =>
    setSort((s) => (s.key === key ? { key, dir: s.dir === "asc" ? "desc" : "asc" } : { key, dir: "asc" }));

  return (
    <PageShell title="Tables" subtitle="Search, filter, sort and paginate">
      <Panel className="min-w-0">
        <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
          <div className="flex h-10 w-full items-center rounded-md border border-gray-300 px-3 sm:h-9 sm:max-w-xs">
            <FiSearch className="h-4 w-4 shrink-0 text-gray-400" />
            <input
              value={query}
              onChange={(e) => { setQuery(e.target.value); setPage(1); }}
              placeholder="Search name or email"
              className="ml-2 w-full min-w-0 bg-transparent text-base focus:outline-none sm:text-sm"
            />
          </div>
          <select
            value={status}
            onChange={(e) => { setStatus(e.target.value); setPage(1); }}
            className="h-10 w-full rounded-md border border-gray-300 px-2 text-base sm:h-9 sm:w-auto sm:text-sm"
          >
            <option>All</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
        </div>

        <div className="-mx-3 overflow-x-auto sm:mx-0">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                {columns.map(([key, label, hide]) => (
                  <th key={key} className={`px-3 py-2 text-left font-medium ${hide}`}>
                    <button onClick={() => toggleSort(key)} className="flex items-center gap-1 uppercase">
                      {label}
                      {sort.key === key && (sort.dir === "asc" ? <FiChevronUp /> : <FiChevronDown />)}
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map((r) => (
                <tr key={r.id} className="border-t border-gray-100">
                  <td className="px-3 py-2.5">
                    <p className="font-medium text-gray-800">{r.name}</p>
                    {/* email shown under the name when its column is hidden */}
                    <p className="text-xs text-gray-500 md:hidden">{r.email}</p>
                  </td>
                  <td className="hidden px-3 py-2.5 text-gray-600 md:table-cell">{r.email}</td>
                  <td className="hidden px-3 py-2.5 text-gray-600 sm:table-cell">{r.role}</td>
                  <td className="px-3 py-2.5">
                    <span className={`whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium ${r.status === "Active" ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-700"}`}>
                      {r.status}
                    </span>
                  </td>
                  <td className="hidden px-3 py-2.5 text-gray-600 lg:table-cell">{r.joined}</td>
                </tr>
              ))}
              {visible.length === 0 && (
                <tr><td colSpan={5} className="px-3 py-6 text-center text-gray-500">No results</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-3 flex flex-col items-center gap-2 text-xs text-gray-500 sm:flex-row sm:justify-between">
          <span>{data.length} result{data.length !== 1 && "s"}</span>
          <div className="flex items-center gap-2">
            <button disabled={current === 1} onClick={() => setPage(current - 1)} className="rounded border border-gray-300 px-3 py-1.5 disabled:opacity-40">Prev</button>
            <span>Page {current} of {pages}</span>
            <button disabled={current === pages} onClick={() => setPage(current + 1)} className="rounded border border-gray-300 px-3 py-1.5 disabled:opacity-40">Next</button>
          </div>
        </div>
      </Panel>
    </PageShell>
  );
};

export default Tables;