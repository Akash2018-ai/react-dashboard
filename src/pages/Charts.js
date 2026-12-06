import React from "react";
import { Line, Bar, Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement,
  BarElement, ArcElement, Title, Tooltip, Legend, Filler,
} from "chart.js";
import PageShell, { Panel } from "../components/PageShell";

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement,
  BarElement, ArcElement, Title, Tooltip, Legend, Filler
);

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const font = { size: 11 };

const base = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { position: "top", align: "end", labels: { usePointStyle: true, boxWidth: 8, font } } },
  scales: {
    x: { grid: { display: false }, ticks: { font } },
    y: { grid: { color: "#f1f5f9" }, ticks: { font } },
  },
};

const area = {
  labels: months,
  datasets: [{
    label: "Visitors",
    data: [120, 190, 150, 220, 260, 240, 310, 290, 340, 380, 360, 420],
    borderColor: "rgb(30, 64, 175)",
    backgroundColor: "rgba(30, 64, 175, 0.12)",
    fill: true, tension: 0.4, borderWidth: 2, pointRadius: 0,
  }],
};

const stacked = {
  labels: ["Q1", "Q2", "Q3", "Q4"],
  datasets: [
    { label: "Online", data: [40, 55, 62, 78], backgroundColor: "rgb(3, 105, 161)", borderRadius: 4 },
    { label: "Retail", data: [25, 30, 28, 40], backgroundColor: "rgb(34, 211, 238)", borderRadius: 4 },
  ],
};
const stackedOpts = {
  ...base,
  scales: { x: { ...base.scales.x, stacked: true }, y: { ...base.scales.y, stacked: true } },
};

const split = {
  labels: ["Direct", "Search", "Social", "Referral"],
  datasets: [{
    data: [35, 30, 20, 15],
    backgroundColor: ["rgb(28, 58, 165)", "rgb(110, 200, 245)", "rgb(5, 160, 190)", "rgb(175, 200, 245)"],
    borderWidth: 0,
  }],
};
const doughnutOpts = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: "68%",
  plugins: { legend: { position: "bottom", labels: { usePointStyle: true, boxWidth: 8, padding: 14, font } } },
};

const Charts = () => (
  <PageShell title="Chart" subtitle="Traffic, sales and sources">
    <Panel title="Visitors this year">
      <div className="h-64"><Line data={area} options={base} /></div>
    </Panel>
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <Panel title="Sales by channel" className="lg:col-span-7">
        <div className="h-64"><Bar data={stacked} options={stackedOpts} /></div>
      </Panel>
      <Panel title="Traffic sources" className="lg:col-span-5">
        <div className="h-64"><Doughnut data={split} options={doughnutOpts} /></div>
      </Panel>
    </div>
  </PageShell>
);

export default Charts;