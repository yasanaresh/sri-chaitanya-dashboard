import React from "react";

const modules = [
  "Students",
  "Application",
  "Employee",
  "Fleet",
  "Warehouse",
  "SMS",
  "Question Bank",
  "Assets Management",
  "Payment Services",
  "CCTV",
  "HRMS",
];

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-white border-r flex flex-col fixed z-10 top-0 left-0 pt-20">
      <div className="py-6 px-6 font-bold text-red-700 text-lg border-b bg-white fixed w-64 top-0 left-0 z-20">
        Sri Chaitanya
        <br />
        <span className="text-xs text-gray-500 font-normal">
          Educational Institutions
        </span>
      </div>
      <div className="mt-28">
        {" "}
        {/* 20(navbar) + 24(header) = 44px */}
        <ul>
          {modules.map((mod, idx) => (
            <li
              key={mod}
              className={`px-6 py-3 cursor-pointer font-medium ${
                idx === 0
                  ? "bg-blue-50 text-blue-700 border-l-4 border-blue-700"
                  : "text-gray-800 hover:bg-gray-100"
              }`}
            >
              {mod}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

export default Sidebar;
