import React from "react";
import Dashboard from "./DashBoard";
import SideBar from "./SideBar";

const Layout = () => (
  <div className="flex min-h-screen bg-gray-100">
    <SideBar />
    <div className="min-w-0 flex-1">
      <Dashboard />
    </div>
  </div>
);

export default Layout;