"use client";

import { useState } from "react";

// Placeholder: this will call POST /investigate once that endpoint exists.
export default function InvestigateButton() {
  const [clicked, setClicked] = useState(false);

  return (
    <div className="flex flex-col items-center gap-3">
      <button
        type="button"
        onClick={() => setClicked(true)}
        className="rounded-md bg-blue-600 px-6 py-3 font-medium text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
      >
        Investigate Cluster
      </button>
      <p role="status" className="min-h-5 text-sm text-slate-600">
        {clicked && "Cluster investigation is not available yet."}
      </p>
    </div>
  );
}
