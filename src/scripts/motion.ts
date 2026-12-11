/** True when the visitor asked the OS for less motion. */
export function prefersReducedMotion(): boolean {
  return matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Calls `callback` each time a target scrolls into view (only the first time
 * with `once`). `rootMargin` fires early, e.g. "600px" = 600px before it shows.
 */
export function onVisible(
  targets: Element | Iterable<Element>,
  callback: (target: Element) => void,
  {
    threshold = 0,
    once = false,
    rootMargin = "0px",
  }: { threshold?: number; once?: boolean; rootMargin?: string } = {},
): void {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        callback(entry.target);
        if (once) observer.unobserve(entry.target);
      }
    },
    { threshold, rootMargin },
  );
  for (const target of targets instanceof Element ? [targets] : targets) {
    observer.observe(target);
  }
}

/** True for a mouse or trackpad that can hover (not touch). */
export function hasFinePointer(): boolean {
  return matchMedia("(hover: hover) and (pointer: fine)").matches;
}
