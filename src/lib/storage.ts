"use client";

import { useSyncExternalStore } from "react";

// Device-only storage. `memory` keeps values for this visit when storage is blocked.
const memory = new Map<string, string | null>();
const listeners = new Set<() => void>();
const OWNED = /^(enjoyed|game|quiz):/;

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function read(key: string): string | null {
  if (memory.has(key)) return memory.get(key) ?? null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function save(key: string, value: string | null) {
  memory.set(key, value);
  try {
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch {
    // Blocked or full: the in-memory copy still serves this visit.
  }
  listeners.forEach((listener) => listener());
}

export function clearAll() {
  let keys = [...memory.keys()];
  try {
    keys = keys.concat(Object.keys(window.localStorage));
  } catch {
    // Storage is blocked, so only memory holds anything.
  }
  keys.filter((key) => OWNED.test(key)).forEach((key) => save(key, null));
}

/** `undefined` until the browser has loaded, then the stored value or `null`. */
export function useStored(key: string): string | null | undefined {
  return useSyncExternalStore(subscribe, () => read(key), () => undefined);
}
