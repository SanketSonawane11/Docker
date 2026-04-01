// app/page.tsx (Next.js App Router)
// Server Dashboard UI (Polished, Modern, Clean)

"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [status, setStatus] = useState("Checking...");
  const [uptime, setUptime] = useState(0);

  useEffect(() => {
    // Simulate server health check
    setTimeout(() => {
      setStatus("LIVE"); // CHANGE: simulated server response
    }, 1000);

    // Uptime counter
    const interval = setInterval(() => {
      setUptime((prev) => prev + 1); // CHANGE: increment uptime every second
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs}h ${mins}m ${secs}s`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black text-white flex items-center justify-center px-4">
      <div className="w-full max-w-4xl bg-zinc-900/70 backdrop-blur-xl rounded-2xl shadow-2xl p-8 border border-zinc-800">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-semibold tracking-wide">
            Server Dashboard
          </h1>
          <div className="flex items-center gap-2">
            <span
              className={`h-3 w-3 rounded-full ${
                status === "LIVE" ? "bg-green-500" : "bg-yellow-400"
              } animate-pulse`}
            ></span>
            <span className="text-sm text-zinc-300">
              {status === "LIVE" ? "Server is Live" : "Checking..."}
            </span>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Status Card */}
          <div className="bg-zinc-800/60 p-6 rounded-xl border border-zinc-700 hover:scale-[1.02] transition">
            <h2 className="text-sm text-zinc-400 mb-2">Status</h2>
            <p className="text-xl font-medium text-green-400">
              {status}
            </p>
          </div>

          {/* Uptime Card */}
          <div className="bg-zinc-800/60 p-6 rounded-xl border border-zinc-700 hover:scale-[1.02] transition">
            <h2 className="text-sm text-zinc-400 mb-2">Uptime</h2>
            <p className="text-xl font-medium">
              {formatTime(uptime)}
            </p>
          </div>

          {/* Latency Card */}
          <div className="bg-zinc-800/60 p-6 rounded-xl border border-zinc-700 hover:scale-[1.02] transition">
            <h2 className="text-sm text-zinc-400 mb-2">Latency</h2>
            <p className="text-xl font-medium text-blue-400">
              {status === "LIVE" ? "24 ms" : "--"}
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-zinc-800"></div>

        {/* Logs Section */}
        <div>
          <h2 className="text-lg mb-4 text-zinc-300">Recent Logs</h2>
          <div className="bg-black/60 rounded-lg p-4 font-mono text-sm text-zinc-400 h-40 overflow-y-auto">
            <p>[INFO] Initializing server...</p>
            <p>[INFO] Connecting to database...</p>
            <p>[SUCCESS] Database connected</p>
            <p>[INFO] Starting services...</p>
            <p className="text-green-400">
              [SUCCESS] Server is running on port 3000
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-xs text-zinc-500">
          Docker Ready
        </div>
      </div>
    </div>
  );
}