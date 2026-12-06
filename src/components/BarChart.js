import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register necessary Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const BarChart = () => {
  // Data for the bar chart
  const data = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu'], // X-axis labels (days of the week)
    datasets: [
      {
        label: 'Dataset 1',
        data: [12, 19, 3, 5,2,1], // Adjusted to match 4 labels
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
        barPercentage: 0.5,
      },
      {
        label: 'Dataset 2',
        data: [8, 15, 10, 7,4,2], // Adjusted to match 4 labels
        backgroundColor: 'rgba(153, 102, 255, 0.6)',
        borderColor: 'rgba(153, 102, 255, 1)',
        borderWidth: 1,
        barPercentage: 0.5,
      },
    ],
  };

  // Chart options
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      tooltip: {
        enabled: true,
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Weekdays',
        },
      },
      y: {
        title: {
          display: true,
          text: 'Values',
        },
        min: 0,
        max: 20,
      },
    },
  };

  return (
    <div className="flex   px-4 py-6 sm:px-6 lg:px-8">
      <div className="w-full max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl bg-white shadow-lg rounded-lg">
        <h2 className="text-lg font-semibold text-center px-4 py-4 sm:text-xl md:text-2xl">
          Weekly Data Bar Chart
        </h2>
        <div className="px-4 sm:px-6 md:px-8">
          <Bar
            data={data}
            options={options}
            className=" h-full sm:h-[350px] md:h-[450px] lg:h-[550px] w- sm:w-[350px] md:w-[450px] lg:w-[550px]"
          />
        </div>
      </div>
    </div>
  );
};

export default BarChart;
