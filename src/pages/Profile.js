import React from "react";
import { FiMail, FiPhone, FiMapPin, FiEdit2 } from "react-icons/fi";
import PageShell, { Panel } from "../components/PageShell";

const activity = [
  { text: "Updated the dashboard layout", time: "2 hours ago" },
  { text: "Commented on the Q4 sales report", time: "Yesterday" },
  { text: "Added 12 new products", time: "3 days ago" },
  { text: "Changed account password", time: "Last week" },
];

const skills = ["UI Design", "React", "Tailwind CSS", "Figma", "Prototyping"];

const Profile = () => (
  <PageShell title="Profile" subtitle="Your personal information">
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
      <div className="h-28 bg-gradient-to-r from-blue-700 to-cyan-400" />
      <div className="flex flex-wrap items-end justify-between gap-3 px-4 pb-4">
        <div className="-mt-10 flex items-end gap-4">
          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            alt="Profile"
            className="h-20 w-20 rounded-full border-4 border-white object-cover"
          />
          <div className="pb-1">
            <h2 className="text-base font-semibold text-gray-900">Thomas Anree</h2>
            <p className="text-xs text-gray-500">UX Designer</p>
          </div>
        </div>
        <button className="flex items-center gap-1.5 rounded-md border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-50">
          <FiEdit2 className="h-3.5 w-3.5" /> Edit profile
        </button>
      </div>
      <div className="grid grid-cols-3 divide-x divide-gray-100 border-t border-gray-100 text-center">
        {[["259", "Posts"], ["129K", "Followers"], ["2K", "Following"]].map(([v, l]) => (
          <div key={l} className="py-3">
            <p className="text-sm font-semibold text-gray-900">{v}</p>
            <p className="text-xs text-gray-500">{l}</p>
          </div>
        ))}
      </div>
    </div>

    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <Panel title="About" className="lg:col-span-5">
        <p className="mb-4 text-sm leading-relaxed text-gray-600">
          Product designer focused on clean, data-heavy interfaces. Works closely with developers to ship
          consistent design systems.
        </p>
        <ul className="space-y-2.5 text-sm text-gray-700">
          <li className="flex items-center gap-2.5"><FiMail className="h-4 w-4 text-gray-400" /> thomas@example.com</li>
          <li className="flex items-center gap-2.5"><FiPhone className="h-4 w-4 text-gray-400" /> +91 98765 43210</li>
          <li className="flex items-center gap-2.5"><FiMapPin className="h-4 w-4 text-gray-400" /> Hyderabad, India</li>
        </ul>
        <div className="mt-4 flex flex-wrap gap-2">
          {skills.map((s) => (
            <span key={s} className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-700">{s}</span>
          ))}
        </div>
      </Panel>

      <Panel title="Recent activity" className="lg:col-span-7">
        <ol className="space-y-4 border-l border-gray-200 pl-4">
          {activity.map((a) => (
            <li key={a.text} className="relative">
              <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-blue-500" />
              <p className="text-sm text-gray-800">{a.text}</p>
              <p className="text-xs text-gray-500">{a.time}</p>
            </li>
          ))}
        </ol>
      </Panel>
    </div>
  </PageShell>
);

export default Profile;