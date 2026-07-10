"use client";

import { useState } from "react";
import { updateWaitlistStatus } from "../actions";

export default function StatusSelect({ id, initialStatus }: { id: string; initialStatus: string }) {
  const [status, setStatus] = useState(initialStatus);
  const [loading, setLoading] = useState(false);

  const handleChange = async (newStatus: string) => {
    setLoading(true);
    try {
      await updateWaitlistStatus(id, newStatus);
      setStatus(newStatus);
    } catch (err) {
      console.error(err);
      alert("Failed to update status");
    } finally {
      setLoading(false);
    }
  };

  const statuses = [
    { value: "new", label: "New", color: "bg-blue-50 text-blue-700 ring-blue-700/10 hover:bg-blue-100" },
    { value: "contacted", label: "Contacted", color: "bg-yellow-50 text-yellow-700 ring-yellow-700/10 hover:bg-yellow-100" },
    { value: "approved", label: "Approved", color: "bg-green-50 text-green-700 ring-green-700/10 hover:bg-green-100" },
    { value: "rejected", label: "Rejected", color: "bg-red-50 text-red-700 ring-red-700/10 hover:bg-red-100" },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-semibold text-gray-900">Current Status</label>
        {loading && (
          <span className="text-xs text-gray-500 flex items-center gap-1">
            <svg className="animate-spin h-3.5 w-3.5 text-gray-500" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Updating...
          </span>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {statuses.map((s) => (
          <button
            key={s.value}
            type="button"
            disabled={loading}
            onClick={() => handleChange(s.value)}
            className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ring-inset cursor-pointer transition-all duration-150 ${
              status === s.value
                ? `${s.color.split(" hover:")[0]} ring-2 scale-105 shadow-sm`
                : "bg-white text-gray-700 ring-gray-200 hover:bg-gray-50"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
