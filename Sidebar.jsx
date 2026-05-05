"use client";
import { useState } from "react";
import { Menu } from "lucide-react";

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="p-2 m-3 rounded-xl bg-white shadow-soft md:hidden"
        onClick={() => setOpen(!open)}
      >
        <Menu />
      </button>

      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-soft p-5 transform transition-transform duration-300 
        ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        {/* Profile */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-gray-300"></div>
          <div>
            <h2 className="font-semibold">Lenox</h2>
            <span className="text-green-500 text-sm">● Online</span>
          </div>
        </div>

        {/* Menu */}
        <nav className="flex flex-col gap-3">
          {["Keys", "Generate", "Profile", "Settings", "Support", "Logout"].map(
            (item) => (
              <button
                key={item}
                className="text-left p-3 rounded-xl hover:bg-gray-100 transition"
              >
                {item}
              </button>
            )
          )}
        </nav>
      </div>
    </>
  );
}