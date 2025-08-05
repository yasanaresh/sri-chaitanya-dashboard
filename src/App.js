import React from "react";

function App() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white min-h-screen shadow-md">
        <div className="p-6 font-bold text-red-700 text-lg border-b">
          Sri Chaitanya
          <br />
          <span className="text-xs text-gray-500 font-normal">
            Educational Institutions
          </span>
        </div>
        <ul>
          {[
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
          ].map((mod, idx) => (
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
      </aside>

      {/* Main content */}
      <main className="flex-1 p-16 pt-24 bg-[#f7f9fb]">
        {/* Navbar */}
        <header className="fixed top-0 left-64 right-0 h-20 bg-white border-b shadow flex items-center justify-end gap-4 px-6 z-10">
          <svg
            className="w-6 h-6 text-gray-600 cursor-pointer"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
            aria-label="bell"
          >
            <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 00-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m4 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <div className="text-gray-700 text-sm">HYD 256789X</div>
          <div className="text-gray-400 text-xs">Cashier</div>
          <div className="w-9 h-9 rounded-full bg-gray-200 overflow-hidden">
            {/* You can add profile img here */}
          </div>
        </header>

        {/* Page content */}
        <section className="mt-8">
          <div className="text-3xl font-bold mb-2">Students Masters</div>
          <div className="text-gray-500 mb-8">
            Access and manage comprehensive student details seamlessly.
            <br />
            View personalized profiles tailored to your campus.
          </div>
          <input
            type="text"
            placeholder="Search for the module"
            className="px-4 py-2 border rounded w-80 focus:outline-none focus:ring"
          />
        </section>
      </main>
    </div>
  );
}

export default App;
