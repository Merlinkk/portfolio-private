import { springValue, styleEffect } from 'motion';
import { pointerSpring } from './motion';
import { onPage } from './page';

// The dotted backdrop (Base.astro) on every page: a spotlight that follows the mouse with a slower trail,
// and one accent ripple each time a page appears. The ripple starts where you clicked to get here,
// or near the top-center on a fresh load.
let press: { x: number; y: number; t: number } | undefined;
addEventListener('pointerdown', event => { press = { x: event.clientX, y: event.clientY, t: performance.now() }; }, { passive: true });

onPage(signal => {
  const layer = document.querySelector<HTMLElement>('.backdrop');
  if (!layer) return;

  const origin = press && performance.now() - press.t < 2000 ? press : { x: innerWidth / 2, y: innerHeight * 0.4 };
  layer.style.setProperty('--rx', `${origin.x}px`);
  layer.style.setProperty('--ry', `${origin.y}px`);
  layer.dataset.ripple = '';

  const pointerX = springValue<string>('0px', pointerSpring);
  const pointerY = springValue<string>('0px', pointerSpring);
  const trailX = springValue<string>('0px', { stiffness: 105, damping: 22 });
  const trailY = springValue<string>('0px', { stiffness: 105, damping: 22 });
  const stopPointer = styleEffect(layer, { '--px': pointerX, '--py': pointerY });
  const stopTrail = styleEffect(layer, { '--tx': trailX, '--ty': trailY });
  addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse') return;
    const x = `${event.clientX}px`;
    const y = `${event.clientY}px`;
    if (layer.hasAttribute('data-lit')) {
      pointerX.set(x); pointerY.set(y); trailX.set(x); trailY.set(y);
    } else {
      pointerX.jump(x); pointerY.jump(y); trailX.jump(x); trailY.jump(y);
      layer.dataset.lit = '';
    }
  }, { passive: true, signal });
  document.documentElement.addEventListener('pointerleave', () => delete layer.dataset.lit, { signal });

  return () => {
    stopPointer();
    stopTrail();
    for (const value of [pointerX, pointerY, trailX, trailY]) value.stop();
  };
});
