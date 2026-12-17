// Astro's client router keeps one document alive across navigations, so a bundled script runs only once.
// onPage runs setup on every page view (the first load too) and tears it down before the next page swaps in.
// Setup must check that its elements exist: it also runs on pages that do not have them.
export function onPage(setup: (signal: AbortSignal) => void | (() => void)) {
  document.addEventListener('astro:page-load', () => {
    const controller = new AbortController();
    const cleanup = setup(controller.signal);
    document.addEventListener('astro:before-swap', () => {
      controller.abort();
      cleanup?.();
    }, { once: true });
  });
}
