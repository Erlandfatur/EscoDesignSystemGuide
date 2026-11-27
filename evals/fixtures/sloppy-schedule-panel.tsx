"use client";

import React, { useState } from "react";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

interface ScheduleRecord {
  id: string;
  customer: string;
  site: string;
  equipment: string;
  serial: string;
  contract: string;
  engineer: string;
  timeRange: string;
  status: string;
}

/**
 * Deliberate AI-slop fixture used to test audit-esco-ui.mjs and Eval 3 refactoring.
 * Contains 12+ seeded Esco Design System violations.
 */
export function SloppySchedulePanel({ record }: { record: ScheduleRecord }) {
  const [error, setError] = useState<string | null>(null);

  return (
    <div className={`${inter.className} rounded-2xl shadow-xl bg-white border border-gray-200 overflow-hidden`}>
      {/* Violation: gradient banner, emoji, shouting badge, retired term "Job Detail" */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-6 text-white flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">🚀 Job Detail — {record.id}</h1>
          <span className="text-[10px] bg-pink-500 text-white px-2 py-0.5 rounded-full font-extrabold">
            URGENT!! {record.status}
          </span>
        </div>
        {/* Violation: multiple filled primary buttons, rounded-full buttons, missing type */}
        <div className="flex gap-2">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full outline-none">
            Submit
          </button>
          <button
            onClick={() => setError("Error!! Something went wrong!! Invalid input detected.")}
            className="bg-[#00467F] text-white px-4 py-2 rounded-full"
          >
            Delete Schedule
          </button>
        </div>
      </div>

      {/* Violation: repeated status, nested card-in-card, hover-only action, clickable div */}
      <div className="p-6 space-y-4 bg-slate-50">
        {error && (
          <div style={{ color: "#dc2626", backgroundColor: "#fee2e2" }} className="p-3 rounded-lg text-xs">
            {error}
          </div>
        )}

        <div className="rounded-xl border border-slate-200 bg-white shadow-md p-4">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-blue-700 font-semibold">Customer &amp; Site</h2>
            <span className="text-amber-600 font-bold text-xs">Status: {record.status}</span>
          </div>
          <div className="grid grid-cols-2 gap-3 text-slate-600 text-sm">
            <div>Customer: {record.customer}</div>
            <div>Site: {record.site}</div>
            <div>Engineer: {record.engineer}</div>
            <div>Time: {record.timeRange}</div>
          </div>
        </div>

        <div className="group rounded-xl border border-slate-200 bg-white shadow-md p-4 flex items-center justify-between">
          <div>
            <div className="font-semibold text-gray-800">{record.equipment}</div>
            <div className="text-gray-400 text-xs">
              Serial: {record.serial} · Contract: {record.contract} · Status: {record.status}
            </div>
          </div>
          {/* Violation: hover-only hidden action + clickable div */}
          <div
            onClick={() => console.log("edit")}
            className="opacity-0 group-hover:opacity-100 transition cursor-pointer bg-blue-50 text-blue-700 px-3 py-1 rounded-md text-xs"
          >
            Edit
          </div>
        </div>
      </div>
    </div>
  );
}

