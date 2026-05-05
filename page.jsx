import Sidebar from "../components/Sidebar";
import Card from "../components/Card";

export default function Dashboard() {
  return (
    <div className="flex">
      <Sidebar />

      <main className="flex-1 p-5 md:ml-64">
        {/* Header */}
        <h1 className="text-2xl font-bold mb-2">Hey, Lenox 👋</h1>

        <div className="flex gap-4 mb-6">
          <span className="text-green-500">● Online</span>
          <span className="text-blue-500">● SSL Secured</span>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card title="Total Keys" value="1200" />
          <Card title="Users" value="340" />
          <Card title="Used Keys" value="900" />
          <Card title="Unused Keys" value="300" />
        </div>

        {/* Account Section */}
        <div className="mt-8 bg-white p-6 rounded-2xl shadow-soft">
          <span className="bg-primary px-3 py-1 rounded-full text-sm">
            Reseller
          </span>

          <h2 className="text-3xl font-bold mt-4">$1,250</h2>
          <p className="text-gray-500">Balance</p>
        </div>
      </main>
    </div>
  );
}
"use client";
import { useState } from "react";

export default function Login() {
  const [loading, setLoading] = useState(false);

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="bg-white p-8 rounded-2xl shadow-soft w-full max-w-sm">
        <h1 className="text-xl font-bold mb-4">
          Good to see you again 👋
        </h1>

        <input
          type="text"
          placeholder="Username"
          className="w-full p-3 mb-3 border rounded-xl"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-3 border rounded-xl"
        />

        <div className="flex justify-between text-sm mb-4">
          <label>
            <input type="checkbox" /> Remember me
          </label>
          <a href="#">Forgot?</a>
        </div>

        <button
          onClick={() => {
            setLoading(true);
            setTimeout(() => setLoading(false), 2000);
          }}
          className="w-full bg-primary p-3 rounded-xl font-semibold hover:scale-105 transition"
        >
          {loading ? "Loading..." : "Login"}
        </button>
      </div>
    </div>
  );
}