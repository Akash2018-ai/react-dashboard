<div className="pt-10 px-4 w-full">
  <div className="mx-auto w-full max-w-[90%] sm:max-w-[80%] md:max-w-[70%] lg:max-w-[60%] bg-white shadow-lg rounded-lg">
    {/* Header Section */}
    <div className="flex items-center p-4 border-b">
      <img
        src="https://via.placeholder.com/40"
        alt="Profile"
        className="w-12 h-12 rounded-full"
      />
      <div className="ml-4">
        <h3 className="text-lg font-semibold sm:text-xl">John Doe</h3>
        <p className="text-gray-500 text-sm sm:text-base">"Weekly data overview"</p>
      </div>
      <span className="ml-auto text-gray-400 text-xs sm:text-sm">5 mins ago</span>
    </div>

    {/* Chart Section */}
    <div className="p-4">
      <h2 className="text-lg font-semibold pb-4 sm:text-xl">Weekly Data Bar Chart</h2>
      <div className="w-full">
        <Bar data={data} options={options} className="w-full h-full" />
      </div>
    </div>
  </div>
</div>
