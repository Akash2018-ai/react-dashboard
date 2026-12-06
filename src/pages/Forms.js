import React, { useState } from "react";
import PageShell, { Panel } from "../components/PageShell";

/* text-base on phones stops iOS from zooming into the field on focus */
const inputCls =
  "w-full rounded-md border border-gray-300 bg-white px-3 py-2.5 text-base text-gray-800 placeholder-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 sm:py-2 sm:text-sm";

const Field = ({ label, children }) => (
  <label className="block">
    <span className="mb-1 block text-xs font-medium text-gray-600">{label}</span>
    {children}
  </label>
);

const Forms = () => {
  const [form, setForm] = useState({
    first: "", last: "", email: "", subject: "General", message: "", agree: false,
  });
  const [sent, setSent] = useState(false);

  const set = (k) => (e) =>
    setForm({ ...form, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <PageShell title="Forms" subtitle="Input fields and form layouts">
      <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-12">
        <Panel title="Contact form" className="min-w-0 lg:col-span-8">
          <form onSubmit={submit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="First name">
                <input className={inputCls} value={form.first} onChange={set("first")} placeholder="John" required />
              </Field>
              <Field label="Last name">
                <input className={inputCls} value={form.last} onChange={set("last")} placeholder="Doe" required />
              </Field>
            </div>
            <Field label="Email">
              <input type="email" className={inputCls} value={form.email} onChange={set("email")} placeholder="you@example.com" required />
            </Field>
            <Field label="Subject">
              <select className={inputCls} value={form.subject} onChange={set("subject")}>
                <option>General</option>
                <option>Support</option>
                <option>Sales</option>
              </select>
            </Field>
            <Field label="Message">
              <textarea rows={4} className={inputCls} value={form.message} onChange={set("message")} placeholder="Write your message..." />
            </Field>
            <label className="flex items-center gap-2 text-sm text-gray-600">
              <input type="checkbox" checked={form.agree} onChange={set("agree")} className="h-4 w-4 shrink-0 rounded border-gray-300" />
              I agree to the terms and conditions
            </label>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
              <button
                type="submit"
                disabled={!form.agree}
                className="w-full rounded-md bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:py-2"
              >
                Send message
              </button>
              {sent && <span className="text-xs text-green-600">Message sent (demo only).</span>}
            </div>
          </form>
        </Panel>

        <Panel title="Input states" className="min-w-0 lg:col-span-4">
          <div className="space-y-4">
            <Field label="Default"><input className={inputCls} placeholder="Default input" /></Field>
            <Field label="Disabled"><input className={`${inputCls} bg-gray-100`} placeholder="Disabled" disabled /></Field>
            <Field label="Error">
              <input className={`${inputCls} border-red-500 focus:border-red-500 focus:ring-red-500`} defaultValue="invalid value" />
              <span className="mt-1 block text-xs text-red-500">This field is invalid.</span>
            </Field>
            <div>
              <span className="mb-1 block text-xs font-medium text-gray-600">Plan</span>
              <div className="space-y-1.5 text-sm text-gray-700">
                {["Free", "Pro", "Team"].map((p) => (
                  <label key={p} className="flex items-center gap-2">
                    <input type="radio" name="plan" defaultChecked={p === "Free"} /> {p}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </Panel>
      </div>
    </PageShell>
  );
};

export default Forms;