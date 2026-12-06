import React, { useState } from "react";
import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  Title,
} from "chart.js";
import 'chart.js/auto'; 


ChartJS.register(ArcElement, Tooltip, Legend, Title);

const PieChart = () => {
 
  const [isMonthly, setIsMonthly] = useState(true);

 

  // Data for the pie chart
  const data = {
    labels: ["Desktop", "Tablet", "Mobile", "Unknown"],
    datasets: [
      {
        label: "Visitor Analytics",
        data: [65, 34, 45, 12], // Percentage for Desktop, Tablet, Mobile, Unknown
        backgroundColor: ["#3498db", "#2ecc71", "#e74c3c", "#f39c12"], // Colors for the segments
        borderWidth: 1,
    
      },
    ],
  };

  // Pie chart options with padding angle and title
  const options = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: "Visitors Analytics", // Heading for the pie chart
        font: {
          size: 22, // Font size
        },
        padding: {
          top: 0, // Add padding to the top of the title
          bottom:50, // Add space below the title
          left:50 ,
          right:50, // Left margin (this acts like ml-10 in Tailwind)
        },



        position: 'top', // Position the title at the top
      
      },

  
      tooltip: {
        callbacks: {
          label: (tooltipItem) => {
            return `${tooltipItem.label}: ${tooltipItem.raw}%`; 
          },
        },
      },
    },
    rotation: Math.PI / 4, 
    cutout: "70%", 
  };

 
  const handleToggle = (period) => {
    setIsMonthly(period === "monthly");
  };

  return (
    <div className="ml-10 mt-10  h-[600px] w-[600px] justify-center bg-white shadow-md rounded-lg">
    
      <div className="flex place-content-end pt-10 pr-4 ">
        <button
          onClick={() => handleToggle("monthly")}
          className={`px-4 py-2 rounded ${isMonthly ? "bg-blue-500 text-white" : "bg-gray-300"}`}
        >
          Monthly
        </button>
        <button
          onClick={() => handleToggle("yearly")}
          className={`px-4 py-2 rounded ${!isMonthly ? "bg-blue-500 text-white" : "bg-gray-300"}`}
        >
          Yearly
        </button>
      </div>

     
      <div className=" size-96 ml-10 ">
        <Pie data={data} options={options} />
      </div>


<div className=" mb-44">
    <div className="flex ml-10 space-x-40">
  <div>
    <div className="w-6 h-6 bg-blue-500 rounded-full mr-3"></div>
    <span>Desktop - 65%</span>
  </div>
  <div >
    <div className="w-6 h-6 bg-green-500 rounded-full mr-3"></div>
    <span>Tablet - 34%</span>
  </div>
  </div>

  <div className="flex ml-10 space-x-40">
  <div >
    <div className="w-6 h-6 bg-red-500 rounded-full mr-3"></div>
    <span>Mobile - 45%</span>
  </div>
  <div >
    <div className="w-6 h-6 bg-yellow-500 rounded-full mr-3"></div>
    <span>Unknown - 12%</span>
  </div>
  </div>
</div>
</div>
  );
};

export default PieChart;
