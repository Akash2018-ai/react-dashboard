import React, { useState } from "react";
import PageShell, { Panel } from "../components/PageShell";

const inputCls =
  "w-full rounded-md border border-gray-300 px-3 py-2.5 text-base focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 sm:py-2 sm:text-sm";

const btnCls =
  "w-full rounded-md bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 sm:w-auto sm:py-2";

const Toggle = ({ checked, onChange, label, hint }) => (
  <div className="flex items-center justify-between gap-4 py-3">
    <div className="min-w-0">
      <p className="text-sm font-medium text-gray-800">{label}</p>
      {hint && <p className="text-xs text-gray-500">{hint}</p>}
    </div>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors sm:h-5 sm:w-9 ${checked ? "bg-blue-600" : "bg-gray-300"}`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all sm:h-4 sm:w-4 ${
          checked ? "left-[22px] sm:left-[18px]" : "left-0.5"
        }`}
      />
    </button>
  </div>
);

const tabs = ["General", "Notifications", "Security"];

const Settings = () => {
  const [tab, setTab] = useState("General");
  const [prefs, setPrefs] = useState({
    email: true, push: false, weekly: true, twoFactor: false, loginAlerts: true,
  });
  const toggle = (k) => (v) => setPrefs({ ...prefs, [k]: v });

  return (
    <PageShell title="Settings" subtitle="Manage your account and preferences">
      <div className="flex gap-1 overflow-x-auto border-b border-gray-200">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`-mb-px whitespace-nowrap border-b-2 px-4 py-2.5 text-sm font-medium sm:py-2 ${
              tab === t ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-800"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "General" && (
        <Panel title="Account details" className="max-w-2xl">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block"><span className="mb-1 block text-xs font-medium text-gray-600">Full name</span><input className={inputCls} defaultValue="Thomas Anree" /></label>
            <label className="block"><span className="mb-1 block text-xs font-medium text-gray-600">Email</span><input className={inputCls} defaultValue="thomas@example.com" /></label>
            <label className="block"><span className="mb-1 block text-xs font-medium text-gray-600">Language</span>
              <select className={inputCls}><option>English</option><option>Hindi</option><option>Telugu</option></select>
            </label>
            <label className="block"><span className="mb-1 block text-xs font-medium text-gray-600">Time zone</span>
              <select className={inputCls}><option>Asia/Kolkata (UTC+05:30)</option><option>UTC</option></select>
            </label>
          </div>
          <button className={`mt-4 ${btnCls}`}>Save changes</button>
        </Panel>
      )}

      {tab === "Notifications" && (
        <Panel title="Notification preferences" className="max-w-2xl">
          <div className="divide-y divide-gray-100">
            <Toggle label="Email notifications" hint="Order and account updates" checked={prefs.email} onChange={toggle("email")} />
            <Toggle label="Push notifications" hint="Alerts on your devices" checked={prefs.push} onChange={toggle("push")} />
            <Toggle label="Weekly report" hint="Summary every Monday" checked={prefs.weekly} onChange={toggle("weekly")} />
          </div>
        </Panel>
      )}

      {tab === "Security" && (
        <div className="max-w-2xl space-y-3 sm:space-y-4">
          <Panel title="Two-step protection">
            <div className="divide-y divide-gray-100">
              <Toggle label="Two-factor authentication" hint="Ask for a code at sign in" checked={prefs.twoFactor} onChange={toggle("twoFactor")} />
              <Toggle label="Login alerts" hint="Email me about new devices" checked={prefs.loginAlerts} onChange={toggle("loginAlerts")} />
            </div>
          </Panel>
          <Panel title="Change password">
            <div className="space-y-3">
              <input type="password" className={inputCls} placeholder="Current password" />
              <input type="password" className={inputCls} placeholder="New password" />
              <button className={btnCls}>Update password</button>
            </div>
          </Panel>
        </div>
      )}
    </PageShell>
  );
};

export default Settings;