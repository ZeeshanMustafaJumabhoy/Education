"use client";

import { useEffect } from "react";
import { save, useStored } from "@/lib/storage";

/** Lets a visitor stop every moving decoration. */
export function MotionToggle() {
  const still = useStored("game:still") === "yes";

  useEffect(() => {
    document.documentElement.toggleAttribute("data-still", still);
  }, [still]);

  return (
    <button type="button" aria-pressed={still} onClick={() => save("game:still", still ? null : "yes")} className="mt-2 min-h-11 cursor-pointer underline">
      {still ? "Turn animations on" : "Pause animations"}
    </button>
  );
}
