"use client";

import { useEffect, useRef, useState } from "react";
import { save, useStored } from "@/lib/storage";
import { scenes } from "./clip-scenes";
import { button } from "./ui";
import "./clip.css";

/** A short animated scene showing what people in a sub field do. */
export function Clip({ id, title }: { id: string; title: string }) {
  const scene = scenes[id];
  const dialog = useRef<HTMLDialogElement>(null);
  const [run, setRun] = useState(0);
  const name = useStored("game:name");
  const seen = useStored(`game:clip:${id}`);

  // Opens by itself once per page per device, after the welcome form, and only if motion is wanted.
  useEffect(() => {
    if (!scene || !name || seen !== null) return;
    if (document.documentElement.hasAttribute("data-still") || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    save(`game:clip:${id}`, "seen");
    dialog.current?.showModal();
  }, [scene, name, seen, id]);

  if (!scene) return null;

  return (
    <>
      <button type="button" onClick={() => dialog.current?.showModal()} className={`${button} mb-6 w-full bg-pop text-ink sm:w-auto`}>
        <span aria-hidden="true">▶</span> Watch what they do
      </button>
      <dialog ref={dialog} className="clip p-3 sm:p-4" aria-labelledby="clip-title">
        <h2 id="clip-title" className="mb-2 font-comic text-2xl tracking-wide text-accent sm:text-3xl">{title}</h2>
        <div key={run}>
          <svg viewBox="0 0 360 240" aria-hidden="true">{scene.art}</svg>
          <ol className="my-3 list-decimal space-y-1 pl-5 text-sm font-semibold sm:text-base">
            {scene.captions.map((caption, i) => (
              <li key={caption} className="clip-caption" style={{ animationDelay: `${[0.3, 2.9, 5.4][i]}s` }}>{caption}</li>
            ))}
          </ol>
        </div>
        <div className="flex justify-between gap-3">
          <button type="button" onClick={() => setRun(run + 1)} className="min-h-11 cursor-pointer px-3 underline">
            Replay
          </button>
          <button type="button" autoFocus onClick={() => dialog.current?.close()} className={`${button} bg-card text-ink`}>
            Continue
          </button>
        </div>
      </dialog>
    </>
  );
}
