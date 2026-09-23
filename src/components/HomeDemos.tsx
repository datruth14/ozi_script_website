"use client";

import { useEffect, useState } from "react";

export function DeviceBridgeCard() {
  const [platform] = useState(
    () => (typeof navigator !== "undefined" ? navigator.platform || "web" : "web"),
  );
  const [online, setOnline] = useState(
    () => (typeof navigator !== "undefined" ? (navigator.onLine ? "online" : "offline") : "..."),
  );
  const [version] = useState("1.0.0");

  useEffect(() => {
    const update = () => setOnline(navigator.onLine ? "online" : "offline");
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  return (
    <>
      <ul className="mt-4 mb-4 space-y-1.5 text-sm text-slate-700">
        <li>
          Running on: <strong><span>{platform}</span></strong>
        </li>
        <li>
          Online: <strong><span>{online}</span></strong>
        </li>
        <li>
          Version: <strong><span>{version}</span></strong>
        </li>
      </ul>
      <button
        type="button"
        onClick={() => alert("Battery API not available in this demo.")}
        className="inline-flex rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
      >
        <i className="fas fa-battery-half mr-2"></i>Check battery level
      </button>
    </>
  );
}

export function ApiPingCard() {
  const [output, setOutput] = useState("Click the button to see live JSON.");

  const fetchPing = async () => {
    try {
      const r = await fetch("/api/ping");
      const data = await r.json();
      setOutput(JSON.stringify(data, null, 2));
    } catch (err) {
      setOutput(`Request failed: ${(err as Error).message}`);
    }
  };

  return (
    <>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={fetchPing}
          className="inline-flex rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          <i className="fas fa-play mr-2"></i>Fetch /api/ping
        </button>
      </div>
      <pre className="mt-4 rounded-xl bg-slate-900 p-4 text-xs leading-relaxed text-slate-100 overflow-x-auto">
        <code>{output}</code>
      </pre>
    </>
  );
}

export function DashboardPlatform() {
  const [platform] = useState(
    () => (typeof navigator !== "undefined" ? navigator.platform || "web" : "..."),
  );

  return <>{platform}</>;
}
