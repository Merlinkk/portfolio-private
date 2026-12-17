import { animate, hover, inView, press, scroll, springValue, stagger, styleEffect } from 'motion';
import { easing, indicatorSpring, reducedMotion, timings } from './motion';
import { onPage } from './page';

const root = document.documentElement;
onPage(signal => {
  const hero = document.querySelector<HTMLElement>('[data-blueprint]');
  if (hero) return setupHome(hero, signal);
});

function setupHome(hero: HTMLElement, signal: AbortSignal) {
  const composition = hero.querySelector<HTMLElement>('.composition')!;
  const backdrop = document.querySelector<HTMLElement>('.backdrop')!;
  const guide = hero.querySelector<HTMLElement>('.draft-frame span')!;
  const lines = hero.querySelectorAll<HTMLElement>('.draft-line');
  const corners = hero.querySelectorAll<HTMLElement>('.draft-frame i');
  const [first, last] = hero.querySelectorAll<HTMLElement>('h1 b');
  const [work, writing] = hero.querySelectorAll<HTMLElement>('.module');
  const copy = hero.querySelector<HTMLElement>('.identity p')!;
  const explore = hero.querySelector<HTMLElement>('.explore')!;
  const island = document.querySelector<HTMLElement>('.island')!;
  const pointer = matchMedia('(hover: hover) and (pointer: fine)');
  const handset = matchMedia('(max-width: 520px)');
  const options = { signal };
  const cleanups: (() => void)[] = [];
  // Full dot field while the hero is on screen; margins only once you scroll into the content (global.css).
  cleanups.push(inView(hero, () => {
    backdrop.dataset.full = '';
    return () => delete backdrop.dataset.full;
  }, { amount: 0.35 }));

  let intro: ReturnType<typeof animate> | undefined;
  if (!reducedMotion.matches) {
    if (root.hasAttribute('data-intro')) {
      const side = handset.matches ? 0 : 17;
      intro = animate([
        [backdrop, { opacity: [0, 1], y: [-5, 0] }, { at: 0, duration: 0.2 }],
        [lines, { scaleX: [0.02, 1] }, { at: 0.06, duration: 0.68 }],
        [guide, { scaleY: [0, 1] }, { at: 0.13, duration: 0.58 }],
        [corners, { opacity: [0, 1] }, { at: 0.45, duration: 0.24 }],
        [island, { opacity: [0, 1], y: [-11, 0] }, { at: 0.12, duration: 0.48 }],
        [first, { y: ['112%', '0%'] }, { at: 0.18, duration: 0.47 }],
        [last, { y: ['112%', '0%'] }, { at: 0.28, duration: 0.47 }],
        [work, { opacity: [0, 1], x: [-side, 0], y: [8, 0] }, { at: 0.55, duration: 0.4 }],
        [writing, { opacity: [0, 1], x: [side, 0], y: [8, 0] }, { at: 0.65, duration: 0.4 }],
        [copy, { opacity: [0, 1], y: [8, 0] }, { at: 0.45, duration: 0.4 }],
        [explore, { opacity: [0, 1], y: [8, 0] }, { at: 0.8, duration: 0.3 }],
      ], { defaultTransition: { ease: easing } });
    }
    delete root.dataset.intro;
    const recede = animate(composition.querySelector('h1')!, { opacity: [1, 0.8], y: [0, 26] }, { ease: 'linear' });
    cleanups.push(scroll(recede, { target: hero, offset: ['start start', 'end start'] }));
    cleanups.push(scroll(value => {
      const drift = reducedMotion.matches || handset.matches ? 0 : value * 12;
      work.style.setProperty('--drift', -drift + 'px');
      writing.style.setProperty('--drift', drift + 'px');
    }, { target: hero, offset: ['start start','end start'] }));

    for (const section of document.querySelectorAll<HTMLElement>('.home-content > section')) {
      cleanups.push(inView(section, () => {
        if (reducedMotion.matches) return;
        section.dataset.entered = '';
        const reveal = section.querySelectorAll<HTMLElement>('.row, .project, .post');
        if (reveal.length) animate(reveal, { opacity: [0.76, 1], y: [7, 0] }, {
          duration: 0.39, delay: stagger(0.05), ease: easing,
        });
      }, { amount: 0.16 }));
    }
  } else {
    delete root.dataset.intro;
  }

  // The dot spotlight itself lives in backdrop.ts (every page). Here: card parallax and widget edge light.
  hero.addEventListener('pointermove', event => {
    if (!pointer.matches || reducedMotion.matches || event.pointerType === 'touch') return;
    const bounds = hero.getBoundingClientRect();
    hero.dataset.lit = '';
    for (const card of [work, writing]) {
      const amount = card === work ? 10 : -8;
      card.style.setProperty('--dx', (event.clientX / bounds.width - .5) * amount + 'px');
      card.style.setProperty('--dy', ((event.clientY - bounds.top) / bounds.height - .5) * amount + 'px');
    }
    const widget = (event.target as Element).closest<HTMLElement>('.module');
    if (widget) {
      const edge = widget.getBoundingClientRect();
      widget.style.setProperty('--edge-x', `${event.clientX - edge.left}px`);
      widget.style.setProperty('--edge-y', `${event.clientY - edge.top}px`);
    }
  }, { ...options, passive: true });
  const clearLight = () => {
    for (const card of [work, writing]) {
      card.style.removeProperty('--dx');
      card.style.removeProperty('--dy');
    }
    delete hero.dataset.lit;
  };
  hero.addEventListener('pointerleave', clearLight, options);
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) {
      intro?.complete();
      clearLight();
    }
  }, options);

  for (const widget of [work, writing]) {
    const lift = springValue<string>('0px', { stiffness: 370, damping: 29, mass: 0.78 });
    const emblem = widget.querySelector<HTMLElement>('.emblem');
    const underline = widget.querySelector<HTMLElement>('.editorial-rule');
    cleanups.push(styleEffect(widget, { '--lift': lift }));
    function highlight(on: boolean) {
      if (reducedMotion.matches) return;
      lift.set(on ? (emblem ? '-3px' : '-4px') : '0px');
      if (emblem) animate(emblem, { y: on ? -2 : 0, rotate: on ? -5 : 0 }, indicatorSpring);
      if (underline) animate(underline, { scaleX: on ? 1 : 0.22 }, { duration: timings.hover, ease: easing });
    }
    cleanups.push(hover(widget, () => {
      highlight(true);
      return () => highlight(widget.matches(':focus-visible'));
    }));
    cleanups.push(press(widget, () => {
      if (reducedMotion.matches) return;
      lift.set('-1px');
      return () => highlight(widget.matches(':hover,:focus-visible'));
    }));
    widget.addEventListener('focus', () => {
      if (widget.matches(':focus-visible')) highlight(true);
    }, options);
    widget.addEventListener('blur', () => highlight(widget.matches(':hover')), options);
    cleanups.push(() => lift.stop());
  }

  return () => {
    intro?.stop();
    clearLight();
    cleanups.forEach(cleanup => cleanup());
  };
}
