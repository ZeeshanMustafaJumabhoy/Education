"use client";

import { useState } from "react";
import { clearAll } from "@/lib/storage";
import { button } from "./ui";

export function ClearData() {
  const [done, setDone] = useState(false);
  return (
    <div className="mt-3">
      <button
        type="button"
        className={button}
        onClick={() => {
          clearAll();
          setDone(true);
        }}
      >
        Clear my saved answers
      </button>
      <p role="status" className="mt-2 font-semibold">{done && "Cleared from this device."}</p>
    </div>
  );
}
