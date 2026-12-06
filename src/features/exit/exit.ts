import { useSyncExternalStore } from "react";

import { type Destination, destinationFor } from "./destinations";

/** A hand-off in progress: where to, and the link it grows from */
export interface Exit {
  url: string;
  destination: Destination;
  from: DOMRect;
}

let current: Exit | null = null;
const listeners = new Set<() => void>();

const set = (exit: Exit | null) => {
  current = exit;
  for (const listener of listeners) listener();
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/** The hand-off in progress, if any (ExitOverlay draws it) */
export const useExit = () =>
  useSyncExternalStore(
    subscribe,
    () => current,
    () => null
  );

/** Clears the overlay, e.g. when Back returns to this page from the cache */
export const cancelExit = () => set(null);

/**
 * Starts the transition out to a known site, from the link that was clicked.
 * Returns false when the site has no outline (or the visitor asks for reduced
 * motion), so the link should just open as usual.
 */
export function startExit(url: string, link: Element) {
  const destination = destinationFor(url);
  if (!destination || current) return false;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  set({ url, destination, from: link.getBoundingClientRect() });
  return true;
}
