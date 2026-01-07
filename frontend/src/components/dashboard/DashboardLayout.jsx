import React from "react";
import Topbar from "./Topbar";
import { Outlet } from "react-router-dom";

const DashboardLayout = () => {
  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <Topbar />

      <div className="p-6 overflow-y-auto flex-1">
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;
