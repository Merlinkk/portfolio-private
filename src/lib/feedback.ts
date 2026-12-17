import { reducedMotion } from './motion';
import { onPage } from './page';

onPage(signal => {
  for (const element of document.querySelectorAll<HTMLElement>('.action, .module')) {
    element.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || reducedMotion.matches) return;
      const rect = element.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      element.style.setProperty('--pull', (4*x)+'px '+(4*y)+'px');
    }, { signal });
    element.addEventListener('pointerleave', () => element.style.removeProperty('--pull'), { signal });
  }
});
