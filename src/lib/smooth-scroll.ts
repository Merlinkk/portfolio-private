import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const lenis = new Lenis({
  autoRaf: true,
  // Lenis drops the glide when the OS asks for reduced motion. This site keeps motion on (see motion.ts).
  respectReducedMotion: false,
  // A longer eased glide per wheel step (Lenis's own demo feel). lerp must be 0 for duration and easing to apply.
  lerp: 0,
  duration: 1.2,
  easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  // A click to another page drops leftover momentum, so the next page does not keep scrolling.
  stopInertiaOnNavigate: true,
  // While search is open the page is locked: hand wheel events back to the browser, which blocks them.
  virtualScroll: () => !document.querySelector('.island[data-state=search]'),
});

// Same-page #links: Lenis glides to the target. preventDefault keeps the router from also jumping there,
// which made the two fight and stop short. Links without a matching id (Writing tag filters) go to the router.
document.addEventListener('click', event => {
  const link = (event.target as Element).closest?.<HTMLAnchorElement>('a[href*="#"]');
  if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const url = new URL(link.href);
  if (url.origin !== location.origin || url.pathname !== location.pathname) return;
  const target = url.hash && document.getElementById(decodeURIComponent(url.hash.slice(1)));
  if (!target) return;
  event.preventDefault();
  history.replaceState(history.state, '', url.hash);
  // Matches html { scroll-padding-top: 100px } so the target stops below the island.
  lenis.scrollTo(target, { offset: -100 });
  // A native jump moves keyboard focus to the target (the skip link relies on it). Do the same.
  if (!target.matches('a, button, input, [tabindex]')) target.tabIndex = -1;
  target.focus({ preventScroll: true });
}, true);

// The client router swaps the page under Lenis: re-measure, and adopt the router's scroll position.
document.addEventListener('astro:page-load', () => {
  lenis.resize();
  lenis.scrollTo(scrollY, { immediate: true, force: true });
});
