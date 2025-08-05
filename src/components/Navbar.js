import React from "react";
import { BellIcon } from "@heroicons/react/24/outline";

function Navbar() {
  return (
    <header className="fixed z-20 top-0 left-0 right-0 bg-white shadow border-b h-20 flex items-center px-8 justify-between">
      <div className="flex-1 flex items-center">
        {/* Left empty for now; can add search/global in future */}
      </div>
      <div className="flex items-center gap-4">
        <BellIcon className="w-6 h-6 text-gray-600 cursor-pointer" />
        <div className="text-gray-700 text-sm">HYD 256789X</div>
        <div className="text-gray-400 text-xs">Cashier</div>
        <div className="w-9 h-9 rounded-full bg-gray-200 overflow-hidden flex items-center justify-center">
          <img
            src="https://randomuser.me/api/portraits/men/32.jpg"
            alt="profile"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </header>
  );
}

export default Navbar;
