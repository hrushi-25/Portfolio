"use client";

import React from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="bg-[#030906] text-white flex min-h-screen flex-col items-center justify-center p-6 text-center">
        <div className="max-w-md p-8 rounded-2xl bg-emerald-950/40 border border-emerald-500/25">
          <h2 className="text-2xl font-medium mb-3 text-emerald-400 font-mono">System Interruption</h2>
          <p className="text-gray-400 text-sm mb-6 font-light">A subsystem encountered an unexpected state.</p>
          <button
            onClick={() => reset()}
            className="px-6 py-2.5 rounded-xl bg-emerald-500 text-black font-semibold text-xs font-mono"
          >
            Reset Telemetry
          </button>
        </div>
      </body>
    </html>
  );
}
