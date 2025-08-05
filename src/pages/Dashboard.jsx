import React from "react";
import Filters from "./Filters";

function Dashboard() {
  return (
    <main className="flex-1 flex justify-center items-start bg-[#f7f9fb] min-h-screen pt-20 pl-64">
      <div className="w-full max-w-6xl mx-auto flex justify-between mt-8">
        {/* Left content */}
        <div className="flex-1 pr-12">
          <div className="text-3xl font-bold mb-2 mt-6">Students Masters</div>
          <div className="text-gray-500 mb-8">
            Access and manage comprehensive student details seamlessly.
            <br />
            View personalized profiles tailored to your campus.
          </div>
          <input
            className="px-4 py-2 w-80 border border-gray-300 rounded focus:outline-none focus:ring"
            placeholder="Search for the module"
            type="text"
          />
        </div>
        {/* Right filters */}
        <div className="mt-8">
          <Filters />
        </div>
      </div>
    </main>
  );
}

export default Dashboard;
