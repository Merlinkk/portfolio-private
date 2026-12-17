import { animate, hover, inView, stagger, type AnimationSequence } from 'motion';
import { easing, reducedMotion } from './motion';
import { onPage } from './page';

onPage(signal => {
  const cleanups: (() => void)[] = [];
  for (const diagram of document.querySelectorAll<HTMLElement>('.schematic')) {
    const trace = diagram.querySelector<SVGPathElement>('.signal')!;
    const bars = diagram.querySelectorAll<SVGPathElement>('.wave-bar');
    const incident = diagram.querySelector<SVGCircleElement>('.incident-ring');
    let running: ReturnType<typeof animate> | undefined;

    function play() {
      if (reducedMotion.matches) return;
      running?.stop();
      const motion: AnimationSequence = [
        [trace, { pathLength: [0, 1], opacity: [0, 0.95, 0] }, { at: 0.12, duration: 2.45 }],
      ];
      if (bars.length || incident) motion.push(bars.length
          ? [bars, { scaleY: [1, 1.48, 0.83, 1] }, { at: 0, delay: stagger(0.021), duration: 0.49 }]
          : [incident!, { scale: [1, 1.65, 1], strokeOpacity: [0.38, 0.74, 0.38] }, { at: 0, duration: 1.2 }]);
      const result = diagram.querySelector('.area, .answer');
      if (result) motion.push([result, {opacity: [0, incident ? .4 : 1, 0]}, {at: incident ? .5 : 1.7, duration:1.45}]);
      const accent = getComputedStyle(diagram).getPropertyValue('--accent').trim();
      for (const items of [diagram.querySelectorAll('figcaption span'), diagram.querySelectorAll('.symbol')]) {
        if (!items.length) continue;
        const color = getComputedStyle(items[0]).color;
        motion.push([items, {color:[color, accent, color], opacity:[1,.9,1]}, {
          at: items.length === 1 ? 1.65 : items.length === 2 ? .85 : 0, duration:1.15, delay:stagger(.85),
        }]);
      }
      running = animate(motion, { defaultTransition: { ease: easing } });
    }
    cleanups.push(hover(diagram, play));
    cleanups.push(inView(diagram, () => {
      play();
      return () => running?.cancel();
    }, { amount: 0.15 }));
    cleanups.push(() => running?.stop());
    diagram.addEventListener('replay', play, { signal });
    diagram.addEventListener('focusin', play, { signal });
  }
  return () => cleanups.forEach(cleanup => cleanup());
});
