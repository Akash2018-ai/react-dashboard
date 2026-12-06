import React, { useState } from "react";
import { ComposableMap, Geographies, Geography, ZoomableGroup } from "react-simple-maps";

// GeoJSON for Canada (can use any Canada-specific GeoJSON dataset)
const geoUrl = "";

const Map = () => {
  const [zoom, setZoom] = useState(1);

  const handleZoomIn = () => {
    if (zoom < 8) setZoom(zoom + 1);
  };

  const handleZoomOut = () => {
    if (zoom > 1) setZoom(zoom - 1);
  };

  return (
    <div className="flex ">
  
  
    {/* Map Container */}
    
    <div className=" ml-10 mt-10 h-[600px] w-[853px] bg-white shadow-lg">
    <h1 className="text-2xl font-bold sm:text-3xl md:text-4xl">
      Canada Region Map
    </h1>
    <div className=" float-end mr-8  ">
        <button
          onClick={handleZoomIn}
          className="bg-blue-500 text-white px-2 py-1 text-sm sm:px-3 sm:py-2 rounded shadow hover:bg-blue-600"
        >
          Zoom In
        </button>
        <button
          onClick={handleZoomOut}
          className="bg-gray-500 text-white px-2 py-1 text-sm sm:px-3 sm:py-2 rounded shadow hover:bg-gray-600"
        >
          Zoom Out
        </button>
      </div>
      <ComposableMap
        projection="geoAlbers"
        projectionConfig={{
          scale: 1000,
          center: [-100, 60], // Center of Canada
        }}
        className="w-full h-full"
      >
        <ZoomableGroup zoom={zoom}>
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  onMouseEnter={() => {
                    const { name } = geo.properties;
                    console.log("Region:", name); // Handle hover actions here
                  }}
                  onMouseLeave={() => console.log("Hover left")}
                  style={{
                    default: {
                      fill: "#D6D6DA",
                      outline: "none",
                    },
                    hover: {
                      fill: "#F53",
                      outline: "none",
                    },
                    pressed: {
                      fill: "#E42",
                      outline: "none",
                    },
                  }}
                />
              ))
            }
          </Geographies>
        </ZoomableGroup>
      </ComposableMap>
  
      {/* Zoom Controls */}
     
    </div>
  </div>
  
  );
};

export default Map;
