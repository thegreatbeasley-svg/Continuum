import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const list = window.matchMedia(QUERY);
  list.addEventListener("change", onChange);
  return () => list.removeEventListener("change", onChange);
}

/**
 * Hydration-safe reduced-motion preference.
 *
 * Returns false on the server and while hydrating, so the first client render
 * matches the server HTML, then the visitor's real preference. (motion's own
 * useReducedMotion() is true straight away, which triggers React error #418.)
 *
 * Because the value can flip after mount, `initial` props alone are not enough:
 * components must also move to their still state when it becomes true.
 */
export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false
  );
}
