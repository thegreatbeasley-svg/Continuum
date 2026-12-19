import { useEffect, useState, type RefObject } from "react";

export type Entrance = "still" | "waiting" | "entering";

/**
 * Entrance animation as progressive enhancement, triggered by one HTML element
 * around a whole graphic.
 *
 *   "still"    — the default and the server HTML: everything visible.
 *   "waiting"  — JavaScript has confirmed the element is off screen: hide it.
 *   "entering" — it has scrolled into view: play the animation.
 *
 * Nothing is hidden unless this code is running to reveal it again. It reads the
 * element's own position on scroll and resize, not IntersectionObserver.
 */
export function useEntrance(ref: RefObject<HTMLElement | null>, enabled: boolean): Entrance {
  const [state, setState] = useState<Entrance>("still");

  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;
    let waiting = false;

    const check = () => {
      const { top, bottom, height } = el.getBoundingClientRect();
      // "in view" = 15% of the element is above the lowest 15% of the screen
      const visible = Math.min(bottom, window.innerHeight * 0.85) - Math.max(top, 0);
      if (height > 0 && visible >= height * 0.15) {
        stop();
        // already on screen when the page loaded: leave it, so it never blinks
        setState(waiting ? "entering" : "still");
      } else if (!waiting) {
        waiting = true;
        setState("waiting");
      }
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
    const frame = requestAnimationFrame(check);
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return stop;
  }, [ref, enabled]);

  return enabled ? state : "still";
}
