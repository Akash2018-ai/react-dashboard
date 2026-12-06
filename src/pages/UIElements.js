import React, { useState } from "react";
import { FiInfo, FiCheckCircle, FiAlertTriangle, FiXCircle } from "react-icons/fi";
import PageShell, { Panel } from "../components/PageShell";

const buttons = [
  ["Primary", "bg-blue-600 text-white hover:bg-blue-700"],
  ["Secondary", "bg-gray-100 text-gray-800 hover:bg-gray-200"],
  ["Success", "bg-green-600 text-white hover:bg-green-700"],
  ["Danger", "bg-red-600 text-white hover:bg-red-700"],
  ["Outline", "border border-gray-300 text-gray-700 hover:bg-gray-50"],
];

const badges = [
  ["Default", "bg-gray-200 text-gray-700"],
  ["Info", "bg-blue-100 text-blue-700"],
  ["Success", "bg-green-100 text-green-700"],
  ["Warning", "bg-yellow-100 text-yellow-700"],
  ["Error", "bg-red-100 text-red-700"],
];

const alerts = [
  { icon: FiInfo, cls: "border-blue-200 bg-blue-50 text-blue-800", text: "A new software update is available." },
  { icon: FiCheckCircle, cls: "border-green-200 bg-green-50 text-green-800", text: "Your changes were saved." },
  { icon: FiAlertTriangle, cls: "border-yellow-200 bg-yellow-50 text-yellow-800", text: "Your plan expires in 3 days." },
  { icon: FiXCircle, cls: "border-red-200 bg-red-50 text-red-800", text: "Payment failed. Try again." },
];

const bars = [["Design", 80, "bg-blue-600"], ["Development", 60, "bg-cyan-500"], ["Testing", 35, "bg-green-500"]];

const UIElements = () => {
  const [tab, setTab] = useState(0);
  const [open, setOpen] = useState(false);

  return (
    <PageShell title="UI Elements" subtitle="Reusable building blocks">
      <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-2">
        <Panel title="Buttons" className="min-w-0">
          <div className="flex flex-wrap gap-2">
            {buttons.map(([l, c]) => (
              <button key={l} className={`rounded-md px-3 py-2 text-xs font-medium sm:py-1.5 ${c}`}>{l}</button>
            ))}
            <button disabled className="rounded-md bg-blue-600 px-3 py-2 text-xs font-medium text-white opacity-50 sm:py-1.5">Disabled</button>
          </div>
        </Panel>

        <Panel title="Badges" className="min-w-0">
          <div className="flex flex-wrap gap-2">
            {badges.map(([l, c]) => (
              <span key={l} className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${c}`}>{l}</span>
            ))}
          </div>
        </Panel>

        <Panel title="Alerts" className="min-w-0">
          <div className="space-y-2">
            {alerts.map(({ icon: Icon, cls, text }) => (
              <div key={text} className={`flex items-start gap-2 rounded-md border px-3 py-2 text-sm ${cls}`}>
                <Icon className="mt-0.5 h-4 w-4 shrink-0" />
                <span className="min-w-0">{text}</span>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Progress" className="min-w-0">
          <div className="space-y-3">
            {bars.map(([l, v, c]) => (
              <div key={l}>
                <div className="mb-1 flex justify-between text-xs text-gray-600"><span>{l}</span><span>{v}%</span></div>
                <div className="h-2 rounded-full bg-gray-100"><div className={`h-2 rounded-full ${c}`} style={{ width: `${v}%` }} /></div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Tabs" className="min-w-0">
          <div className="flex gap-1 overflow-x-auto border-b border-gray-200">
            {["Overview", "Details", "Reviews"].map((t, i) => (
              <button
                key={t}
                onClick={() => setTab(i)}
                className={`-mb-px whitespace-nowrap border-b-2 px-3 py-2 text-sm sm:py-1.5 ${tab === i ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500"}`}
              >
                {t}
              </button>
            ))}
          </div>
          <p className="pt-3 text-sm text-gray-600">Content for tab {tab + 1}.</p>
        </Panel>

        <Panel title="Modal and avatars" className="min-w-0">
          <button onClick={() => setOpen(true)} className="w-full rounded-md bg-blue-600 px-3 py-2 text-xs font-medium text-white hover:bg-blue-700 sm:w-auto sm:py-1.5">
            Open modal
          </button>
          <div className="mt-4 flex -space-x-2">
            {[32, 72, 8, 97].map((n, i) => (
              <img
                key={n}
                src={`https://randomuser.me/api/portraits/${i % 2 ? "women" : "men"}/${n}.jpg`}
                alt=""
                className="h-8 w-8 rounded-full border-2 border-white object-cover"
              />
            ))}
          </div>
        </Panel>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-3 sm:items-center sm:p-4" onClick={() => setOpen(false)}>
          <div className="max-h-[90vh] w-full max-w-sm overflow-y-auto rounded-lg bg-white p-5 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-base font-semibold text-gray-900">Delete item?</h3>
            <p className="mt-1 text-sm text-gray-600">This action cannot be undone.</p>
            <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button onClick={() => setOpen(false)} className="rounded-md border border-gray-300 px-3 py-2 text-xs sm:py-1.5">Cancel</button>
              <button onClick={() => setOpen(false)} className="rounded-md bg-red-600 px-3 py-2 text-xs text-white sm:py-1.5">Delete</button>
            </div>
          </div>
        </div>
      )}
    </PageShell>
  );
};

export default UIElements;