import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const LineChart = () => {
  const data = {
    labels: [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ],
    datasets: [
      {
        label: "Dataset 1",
        data: [45, 50, 60, 55, 70, 80, 85, 90, 92, 85, 88, 95],
        fill: false,
        borderColor: "rgba(75,192,192,1)",
        tension: 0.1,
        pointRadius: 5,
      },
      {
        label: "Dataset 2",
        data: [30, 35, 45, 50, 60, 65, 75, 80, 85, 90, 95, 100],
        fill: false,
        borderColor: "rgba(255,99,132,1)",
        tension: 0.1,
        pointRadius: 5,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      tooltip: {
        enabled: true,
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Months",
        },
      },
      y: {
        title: {
          display: true,
          text: "Values",
        },
        min: 0,
        max: 100,
      },
    },
  };

  return (
    <div className="flex justify-center items-center px-4 py-6 sm:px-6 lg:px-8">
    <div className="w-full max-w-6xl bg-white shadow-lg rounded-lg">
      <h2 className="px-4 py-4 text-lg font-semibold text-center sm:text-xl md:text-2xl lg:text-3xl">
        Monthly Sales Chart
      </h2>
      <div className="px-4 sm:px-6 lg:px-8">
        <Line 
          data={data} 
          options={options} 
          className="w-full h-[250px] sm:h-[350px] md:h-[450px] lg:h-[550px]" 
        />
      </div>
    </div>
  </div>
  
  );
};

export default LineChart;
