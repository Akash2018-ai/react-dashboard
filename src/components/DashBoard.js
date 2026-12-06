import React from "react";
import {
  FiSearch, FiEye, FiShoppingCart, FiShoppingBag, FiUsers,
} from "react-icons/fi";
import { Line, Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement,
  BarElement, ArcElement, Title, Tooltip, Legend,
} from "chart.js";
import vimeoLogo from "./Vimeo.png";

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement,
  BarElement, ArcElement, Title, Tooltip, Legend
);

/* ───────────── Data ───────────── */

const lineData = {
  labels: ["Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"],
  datasets: [
    {
      label: "Sales",
      data: [23, 11, 22, 27, 13, 22, 37, 21, 44, 22, 30, 45],
      borderColor: "rgb(30, 64, 175)",
      backgroundColor: "rgb(30, 64, 175)",
      tension: 0.35, borderWidth: 2, pointRadius: 3,
    },
    {
      label: "Revenue",
      data: [30, 25, 36, 30, 45, 35, 64, 52, 59, 36, 39, 51],
      borderColor: "rgb(56, 189, 248)",
      backgroundColor: "rgb(56, 189, 248)",
      tension: 0.35, borderWidth: 2, pointRadius: 3,
    },
  ],
};

const barData = {
  labels: ["M", "T", "W", "T", "F", "S", "S"],
  datasets: [
    { label: "Sales", data: [44, 55, 41, 67, 22, 43, 65], backgroundColor: "rgb(3, 105, 161)", borderRadius: 4 },
    { label: "Revenue", data: [13, 23, 20, 8, 13, 27, 15], backgroundColor: "rgb(34, 211, 238)", borderRadius: 4 },
  ],
};

const deviceData = {
  labels: ["Desktop", "Tablets", "Mobile", "Unknown"],
  datasets: [
    {
      data: [65, 34, 45, 12],
      backgroundColor: ["rgb(28, 58, 165)", "rgb(110, 200, 245)", "rgb(5, 160, 190)", "rgb(175, 200, 245)"],
      borderWidth: 0,
    },
  ],
};

const stats = [
  { icon: FiEye, value: "$3.456K", label: "Total views", change: "0.43%", tone: "text-green-500" },
  { icon: FiShoppingCart, value: "$45.2K", label: "Total Profit", change: "4.35%", tone: "text-green-500" },
  { icon: FiShoppingBag, value: "2.450", label: "Total Product", change: "2.59%", tone: "text-green-500" },
  { icon: FiUsers, value: "3.456", label: "Total Users", change: "0.95%", tone: "text-cyan-500" },
];

const channels = [
  { source: "Google", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg", visitors: "3.5K", revenue: "$5,768", sales: "590", conversion: "4.8%" },
  { source: "Twitter", logo: "https://banner2.cleanpng.com/20240119/sut/transparent-x-logo-logo-brand-identity-company-organization-black-background-white-x-logo-for-1710916376217.webp", visitors: "2.2K", revenue: "$4,635", sales: "467", conversion: "4.3%" },
  { source: "Github", logo: "https://upload.wikimedia.org/wikipedia/commons/9/91/Octicons-mark-github.svg", visitors: "2.1K", revenue: "$4,290", sales: "420", conversion: "3.7%" },
  { source: "Vimeo", logo: vimeoLogo, visitors: "1.5K", revenue: "$3,580", sales: "389", conversion: "2.5%" },
  { source: "Facebook", logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/Facebook_f_logo_%282019%29.svg", visitors: "3.5K", revenue: "$6,768", sales: "390", conversion: "4.2%" },
];

/* [header label, row key, text classes, classes that hide the column on small screens] */
const channelColumns = [
  ["Visitors", "visitors", "text-gray-600", "hidden sm:table-cell"],
  ["Revenue", "revenue", "font-medium text-green-600", ""],
  ["Sales", "sales", "text-gray-600", "hidden md:table-cell"],
  ["Conversion", "conversion", "text-blue-500", ""],
];

const chats = [
  { name: "David Helio", image: "https://randomuser.me/api/portraits/men/32.jpg", text: "How are you?", time: "12 min" },
  { name: "Henry Fisher", image: "https://randomuser.me/api/portraits/women/72.jpg", text: "Waiting for you!", time: "12 min" },
  { name: "John Doe", image: "https://randomuser.me/api/portraits/women/8.jpg", text: "What's up?", time: "32 min" },
  { name: "Jane Doe", image: "https://randomuser.me/api/portraits/men/97.jpg", text: "Great", time: "32 min" },
  { name: "John Doe", image: "https://randomuser.me/api/portraits/men/5.jpg", text: "Hello", time: "32 min" },
  { name: "John Doe", image: "https://randomuser.me/api/portraits/men/9.jpg", text: "Good morning", time: "32 min" },
];

/* ───────────── Chart options ───────────── */

const axisFont = { size: 11 };

const cartesianOptions = {
  responsive: true,
  maintainAspectRatio: false, // height is controlled by the wrapper div
  plugins: {
    legend: {
      position: "top",
      align: "end",
      labels: { usePointStyle: true, pointStyle: "circle", boxWidth: 8, boxHeight: 8, padding: 14, font: axisFont },
    },
  },
  scales: {
    x: { grid: { display: false }, ticks: { font: axisFont, maxRotation: 0, autoSkip: true } },
    y: { grid: { color: "#f1f5f9" }, ticks: { font: axisFont } },
  },
};

const doughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: "70%",
  plugins: {
    legend: {
      position: "bottom",
      labels: { usePointStyle: true, boxWidth: 8, padding: 14, font: axisFont },
    },
    tooltip: {
      callbacks: {
        // shows each slice's real share of the total
        label: (ctx) => {
          const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
          const pct = ((ctx.parsed / total) * 100).toFixed(1);
          return ` ${ctx.label}: ${pct}%`;
        },
      },
    },
  },
};

/* ───────────── Small building blocks ───────────── */

const Panel = ({ title, className = "", children }) => (
  <section className={`min-w-0 rounded-lg border border-gray-200 bg-white p-3 shadow-sm sm:p-4 ${className}`}>
    <h2 className="mb-3 text-sm font-semibold text-gray-800 sm:text-base">{title}</h2>
    {children}
  </section>
);

const StatCard = ({ icon: Icon, value, label, change, tone }) => (
  <div className="rounded-lg border border-gray-200 bg-white p-3 shadow-sm sm:p-4">
    <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-indigo-700 sm:mb-3 sm:h-9 sm:w-9">
      <Icon className="h-4 w-4" />
    </div>
    <p className="text-lg font-semibold leading-tight text-gray-900 sm:text-xl">{value}</p>
    <div className="mt-1 flex flex-wrap items-center justify-between gap-x-2 text-xs">
      <span className="text-gray-500">{label}</span>
      <span className={`font-medium ${tone}`}>{change}</span>
    </div>
  </div>
);

/* ───────────── Page ───────────── */

const DashBoard = () => (
  <div className="min-h-screen min-w-0 flex-1 bg-gray-100">
    {/* Top bar */}
    <header className="sticky top-0 z-20 flex h-12 items-center border-b border-gray-200 bg-white pl-14 pr-3 sm:pr-4 lg:pl-4">
      <FiSearch className="h-4 w-4 shrink-0 text-gray-500" />
      <input
        type="text"
        placeholder="Type to search..."
        className="ml-2 h-full w-full min-w-0 bg-transparent text-sm focus:outline-none"
      />
    </header>

    <main className="mx-auto w-full max-w-screen-2xl space-y-3 p-3 sm:space-y-4 sm:p-4 lg:p-6">
      {/* KPI cards */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      {/* Row: line + bar */}
      <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-12">
        <Panel title="Line Chart" className="lg:col-span-7">
          <div className="h-52 sm:h-60">
            <Line data={lineData} options={cartesianOptions} />
          </div>
        </Panel>
        <Panel title="Bar Chart" className="lg:col-span-5">
          <div className="h-52 sm:h-60">
            <Bar data={barData} options={cartesianOptions} />
          </div>
        </Panel>
      </div>

      {/* Row: table + doughnut */}
      <div className="grid grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-12">
        <Panel title="Top Channels" className="lg:col-span-8">
          <div className="-mx-3 overflow-x-auto sm:mx-0">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                  <th className="px-3 py-2 text-left font-medium">Source</th>
                  {channelColumns.map(([h, , , hide]) => (
                    <th key={h} className={`px-3 py-2 text-left font-medium ${hide}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {channels.map((c) => (
                  <tr key={c.source} className="border-t border-gray-100">
                    <td className="px-3 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <img src={c.logo} alt={c.source} className="h-5 w-5 shrink-0 object-contain" />
                        <span className="text-gray-800">{c.source}</span>
                      </div>
                    </td>
                    {channelColumns.map(([h, key, cls, hide]) => (
                      <td key={h} className={`px-3 py-2.5 ${cls} ${hide}`}>{c[key]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel title="Visitors Analytics" className="lg:col-span-4">
          <div className="h-56 sm:h-64">
            <Doughnut data={deviceData} options={doughnutOptions} />
          </div>
        </Panel>
      </div>

      {/* Chat box: full width, multi-column list */}
      <Panel title="Chat Box">
        <ul className="grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2 xl:grid-cols-3">
          {chats.map((p, i) => (
            <li key={i} className="flex items-center gap-3">
              <img src={p.image} alt={p.name} className="h-9 w-9 shrink-0 rounded-full object-cover" />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-gray-800">{p.name}</p>
                <p className="truncate text-xs text-gray-500">
                  {p.text} · {p.time}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Panel>
    </main>
  </div>
);

export default DashBoard;