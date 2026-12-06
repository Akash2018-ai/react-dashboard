

const TopChannels = () => {
  
  
  
    return (
      <div className=" bg-white rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-10">Top Channels</h2>
        <div className="overflow-x-auto ">
          <table className="min-w-full h-[600px]   bg-white rounded-lg shadow-md">
            <thead>
              <tr className="bg-gray-400">
                <th className="px-6 py-3 text-left text-sm font-medium text-black">Source</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-black">Visitors</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-black">Revenues</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-black">Sales</th>
                <th className="px-6 py-3 text-left text-sm font-medium text-black">Conversion</th>
              </tr>
            </thead>
            <tbody>
              {data.map((channel, index) => (
                <tr
                  key={index}
                  className={`border-b ${
                    index % 2 === 0 ? "bg-white-50" : "bg-white"
                  }`}
                >
                  {/* Source */}
                  <td className="px-6 py-4 flex items-center space-x-3">
                    <img
                      src={channel.image}
                      alt={`${channel.source} logo`}
                      className="w-8 h-8 rounded-full"
                    />
                    <span className="text-sm font-medium  text-gray-800">
                      {channel.source}
                    </span>
                  </td>
                  {/* Visitors */}
                  <td className="px-6 py-4">
                    <div className=" text-black p-2 rounded-md text-center">
                      {channel.visitors}
                    </div>
                  </td>
                  {/* Revenues */}
                  <td className="px-6 py-4">
                    <div className=" text-green-600 p-2 rounded-md text-center">
                      {channel.revenue}
                    </div>
                  </td>
                  {/* Sales */}
                  <td className="px-6 py-4">
                    <div className=" text-black p-2 rounded-md text-center">
                      {channel.sales}
                    </div>
                  </td>
                  {/* Conversion */}
                  <td className="px-6 py-4">
                    <div className=" text-blue-200 p-2 rounded-md text-center">
                      {channel.conversion}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };
  
  export default TopChannels;
  