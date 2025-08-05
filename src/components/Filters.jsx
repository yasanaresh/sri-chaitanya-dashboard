import React from "react";

const filters = [
  "State",
  "City",
  "Campus",
  "Fee Payment Year",
  "Fee Heads",
  "Organization",
  "Card Type",
  "Stream",
  "Program Name",
  "Exam Program",
  "Course Track",
];

function Filters() {
  return (
    <div className="flex flex-wrap gap-3 max-w-lg">
      {filters.map((name) => (
        <button
          key={name}
          className="bg-white shadow border border-gray-300 rounded-full px-4 py-2 text-gray-700 text-sm hover:bg-blue-50 cursor-pointer"
        >
          {name}
        </button>
      ))}
    </div>
  );
}

export default Filters;
