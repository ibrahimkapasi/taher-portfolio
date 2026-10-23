"use client";

import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

/**
 * The visitor's reduced-motion preference, safe to use during render.
 * It reads false on the server and during hydration, so server and client markup match,
 * then updates to the real preference straight after hydration.
 * Motion props should not branch on this: MotionConfig reducedMotion="user" handles those.
 * Use it for behaviour, such as whether highlights autoplay.
 */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}
