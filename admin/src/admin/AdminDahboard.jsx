import React from "react";
import Card from "./Card";

export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card title="Total Books" value="128" />
        <Card title="Active Users" value="512" />
        <Card title="Monthly Reads" value="1.4k" />
        <Card title="New Discussions" value="38" />
      </div>

      {/* Large Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <div className="bg-white p-6 rounded-xl shadow-lg h-72">
          <h2 className="font-semibold mb-4">Book Activity</h2>
          <div className="h-full flex items-center justify-center text-gray-400">
            Chart Placeholder
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-lg h-72">
          <h2 className="font-semibold mb-4">User Growth</h2>
          <div className="h-full flex items-center justify-center text-gray-400">
            Chart Placeholder
          </div>
        </div>
      </div>
    </div>
  );
}
