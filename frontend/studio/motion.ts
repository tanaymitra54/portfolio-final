import { useEffect, useRef, type RefObject } from "react";

export const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));

type Frame = { p: number; mx: number; my: number };

/**
 * Drives `paint` from scroll position and pointer, eased so a mouse wheel does not step.
 * p runs 0 to 1 while the element travels: through its pinned distance ("pin"),
 * or from entering the bottom of the viewport to being fully in view ("enter").
 * The loop sleeps once everything has settled.
 */
export function useScrub(
  ref: RefObject<HTMLElement | null>,
  mode: "pin" | "enter",
  enabled: boolean,
  paint: (f: Frame) => void,
) {
  const paintRef = useRef(paint);
  paintRef.current = paint;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!enabled) {
      paintRef.current({ p: mode === "pin" ? 0 : 1, mx: 0, my: 0 });
      return;
    }
    const now: Frame = { p: -1, mx: 0, my: 0 };
    const goal: Frame = { p: 0, mx: 0, my: 0 };
    let raf = 0;

    const tick = () => {
      raf = 0;
      let moving = false;
      if (now.p < 0) now.p = goal.p;
      for (const k of ["p", "mx", "my"] as const) {
        const gap = goal[k] - now[k];
        if (Math.abs(gap) < 0.0005) now[k] = goal[k];
        else {
          now[k] += gap * (k === "p" ? 0.2 : 0.08);
          moving = true;
        }
      }
      paintRef.current(now);
      if (moving) raf = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const measure = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      goal.p = mode === "pin" ? clamp(-r.top / Math.max(1, r.height - vh)) : clamp((vh - r.top) / Math.min(r.height, vh));
      if (goal.p !== now.p) wake();
    };
    const point = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || goal.p >= 1) return;
      goal.mx = e.clientX / window.innerWidth - 0.5;
      goal.my = e.clientY / window.innerHeight - 0.5;
      wake();
    };
    measure();
    wake();
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    if (mode === "pin") window.addEventListener("pointermove", point, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", point);
    };
  }, [ref, mode, enabled]);
}

/** Marks every [data-build] element inside the root with data-in once it scrolls into view. */
export function useBuildIn(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-in", "");
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    root.current?.querySelectorAll("[data-build]").forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [root]);
}
