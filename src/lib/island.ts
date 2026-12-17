import { animate, animateLayout, hover, motionValue, press, scroll, springValue, stagger, styleEffect } from 'motion';
import { easing, indicatorSpring, islandSpring, reducedMotion, timings } from './motion';
import { onPage } from './page';

type Rest = 'compact' | 'reading' | 'navigation';
type State = Rest | 'navigation' | 'search' | 'appearance';

onPage(signal => {
  const island = document.querySelector<HTMLElement>('[data-island]');
  if (island) return setupIsland(island, signal);
});

function setupIsland(island: HTMLElement, signal: AbortSignal) {
  const stage = island.querySelector<HTMLElement>('[data-stage]')!;
  const glass = island.querySelector<HTMLElement>('[data-glass]')!;
  const shade = island.querySelector<HTMLElement>('[data-shade]')!;
  const fallback = island.querySelector<HTMLElement>('.island-fallback')!;
  const faces = Array.from(stage.querySelectorAll<HTMLElement>('[data-face]'));
  // Desktop keeps the full navigation open at rest; phones get the compact label.
  // ponytail: chosen once at load, a resize across 520px needs a reload.
  const rest = (matchMedia('(min-width: 521px)').matches ? 'navigation' : island.dataset.rest) as Rest;
  const restingFace = faces.find(face => face.dataset.face === rest)!;
  const navigation = stage.querySelector<HTMLElement>('[data-face="navigation"]')!;
  const appearance = stage.querySelector<HTMLElement>('[data-face="appearance"]')!;
  const search = stage.querySelector<HTMLElement>('[data-face="search"]')!;
  const trigger = stage.querySelector<HTMLButtonElement>('[data-open-navigation]')!;
  const appearanceButton = stage.querySelector<HTMLButtonElement>('[data-open-appearance]')!;
  const searchButton = stage.querySelector<HTMLButtonElement>('[data-open-search]')!;
  const input = search.querySelector('input')!;
  const resultList = search.querySelector('ul')!;
  const status = search.querySelector<HTMLElement>('[role="status"]')!;
  const results = Array.from(resultList.querySelectorAll('li'));
  const links = Array.from(navigation.querySelectorAll<HTMLAnchorElement>('.island-links a'));
  const activeLink = links.find(link => link.hasAttribute('aria-current'));
  const settings = Array.from(appearance.querySelectorAll<HTMLButtonElement>('[data-setting]'));
  const maskTargets = Array.from(document.querySelectorAll<HTMLElement>('main, footer, .skip'));
  const options = { signal };
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const rail = island.querySelector<HTMLElement>('[data-rail]')!;
  const wide = matchMedia('(min-width: 521px)');
  let docked = false;
  const cleanups: (() => void)[] = [];

  const geometries: Record<State, { width: number; radius: number }> = {
    compact: { width: 136, radius: 26 },
    reading: { width: 176, radius: 26 },
    navigation: { width: 430, radius: 26 },
    appearance: { width: 336, radius: 20 },
    search: { width: 500, radius: 21 },
  };
  let state: State = rest;
  let current = restingFace;
  let pinned = false;
  let pointerInside = false;
  let deferred = 0;
  let visible = results;
  let selectedIndex = 0;
  let searchReturn: { state: State; focus: HTMLElement } = { state: rest, focus: trigger };
  let activeAnimation: ReturnType<typeof animate> | undefined;
  let exitAnimation: ReturnType<typeof animate> | undefined;
  let shadeAnimation: ReturnType<typeof animate> | undefined;
  let labelAnimation: ReturnType<typeof animate> | undefined;
  let radiusAnimation: ReturnType<typeof animate> | undefined;

  const radius = motionValue(geometries[rest].radius);
  const shadow = motionValue('0px 8px 24px rgba(0, 0, 0, 0.25)');
  const navIndicator = activeLink?.querySelector<HTMLElement>('.island-indicator') ?? document.createElement('span');
  const searchIndicator = document.createElement('span');
  for (const marker of [navIndicator, searchIndicator]) {
    marker.className = 'island-indicator';
    marker.dataset.layout = '';
    marker.setAttribute('aria-hidden', 'true');
  }
  if (activeLink) activeLink.prepend(navIndicator);
  stage.style.setProperty('--island-width', `${geometries[rest].width}px`);
  island.dataset.state = rest;
  stage.hidden = false;
  releaseFaces(restingFace);
  restingFace.hidden = false;
  restingFace.inert = false;
  island.dataset.ready = '';
  fallback.hidden = true;
  cleanups.push(styleEffect(glass, { borderRadius: radius, boxShadow: shadow }));

  function writeGeometry(next: State) {
    island.dataset.state = next;
    stage.inert = docked && next !== 'search';
    stage.style.setProperty('--island-width', `${geometries[next].width}px`);
    trigger.setAttribute('aria-expanded', String(next === 'navigation'));
  }
  function releaseFaces(keep: HTMLElement) {
    for (const face of faces) {
      if (face === keep) continue;
      face.hidden = true;
      face.inert = true;
      delete face.dataset.exiting;
      face.style.removeProperty('transform');
      face.style.removeProperty('opacity');
      face.style.removeProperty('clip-path');
    }
  }
  function updateShade(open: boolean) {
    shadeAnimation?.stop();
    maskTargets.forEach(element => element.inert = open);
    if (reducedMotion.matches) {
      shade.hidden = !open;
      return;
    }
    shade.hidden = false;
    shadeAnimation = animate(shade, { opacity: open ? [0, 1] : 0 }, { duration: 0.18 });
    if (!open) void shadeAnimation.then(() => {
      if (state !== 'search') shade.hidden = true;
    });
  }
  function show(next: State, focus?: HTMLElement) {
    clearTimeout(deferred);
    if (next === state) return;
    const previous = current;
    const fromSearch = state === 'search';
    const toSearch = next === 'search';
    const nextFace = faces.find(face => face.dataset.face === next)!;
    const previousWidth = previous.offsetWidth;
    const nextFocus = focus ?? (toSearch ? input : next === 'navigation' && previous.contains(document.activeElement) ? activeLink ?? links[0] : undefined);
    activeAnimation?.stop();
    exitAnimation?.stop();
    labelAnimation?.stop();
    radiusAnimation?.stop();
    releaseFaces(previous);
    state = next;
    current = nextFace;

    const swap = () => {
      if (current !== nextFace) return;
      previous.inert = true;
      if (reducedMotion.matches) previous.hidden = true;
      else {
        previous.style.setProperty('--exit-width', `${previousWidth}px`);
        previous.dataset.exiting = '';
      }
      nextFace.hidden = false;
      nextFace.inert = false;
      writeGeometry(next);
      if (reducedMotion.matches) radius.jump(geometries[next].radius);
      if (fromSearch !== toSearch) updateShade(toSearch);
      nextFocus?.focus({ preventScroll: true });
    };
    if (reducedMotion.matches) swap();
    else animateLayout(stage, () => {
      swap();
      if (current !== nextFace) return;
      radiusAnimation = animate(radius, geometries[next].radius, islandSpring);
      const inset = Math.max(0, (nextFace.offsetWidth - previousWidth) / 2);
      exitAnimation = animate(previous, { opacity: 0, y: -4 }, { duration: timings.exit, ease: easing });
      void exitAnimation.then(() => {
        if (current === previous) return;
        previous.hidden = true;
        delete previous.dataset.exiting;
      });
      activeAnimation = animate(nextFace, {
        opacity: [0, 1],
        y: [5, 0],
        clipPath: [`inset(0px ${inset}px)`, 'inset(0px 0px)'],
      }, {
        duration: timings.content,
        delay: 0.065,
        ease: easing,
      });
      if (next === 'navigation') {
        labelAnimation = animate([...links, ...navigation.querySelectorAll('.island-tools > *')], { opacity: [0, 1], y: [4, 0] }, {
          duration: 0.18,
          delay: stagger(timings.stagger, { startDelay: 0.07 }),
          ease: easing,
        });
      }
    }, islandSpring);
  }

  function closeNavigation(restoreFocus = false) {
    pinned = false;
    show(rest, restoreFocus ? trigger : undefined);
  }
  function scheduleCollapse() {
    clearTimeout(deferred);
    if (state !== 'navigation' || pinned || pointerInside || stage.contains(document.activeElement)) return;
    deferred = window.setTimeout(() => closeNavigation(), 175);
  }
  cleanups.push(hover(trigger, () => {
    pointerInside = true;
    clearTimeout(deferred);
    if (finePointer.matches && state === rest) {
      deferred = window.setTimeout(() => show('navigation'), 85);
    }
    return () => clearTimeout(deferred);
  }));
  cleanups.push(hover(stage, () => {
    pointerInside = true;
    return () => {
      pointerInside = false;
      scheduleCollapse();
    };
  }));
  trigger.addEventListener('click', () => {
    pinned = true;
    show('navigation', activeLink ?? links[0]);
  }, options);
  appearanceButton.addEventListener('click', () => {
    pinned = true;
    show('appearance', appearance.querySelector('button')!);
  }, options);
  appearance.querySelector('[data-close-appearance]')!.addEventListener('click', () => {
    show('navigation', appearanceButton);
  }, options);

  function moveMarker(marker: HTMLElement, target: HTMLElement | undefined, scope: HTMLElement) {
    if (marker.parentElement === target) return;
    if (!target) { marker.remove(); return; }
    const move = () => target.prepend(marker);
    if (!marker.isConnected || reducedMotion.matches) move();
    else animateLayout(scope, move, indicatorSpring);
  }
  function setNavMarker(link = activeLink) { moveMarker(navIndicator, link, navigation); }
  cleanups.push(hover(links, element => {
    setNavMarker(element as HTMLAnchorElement);
    return () => setNavMarker();
  }));
  navigation.addEventListener('focusin', event => {
    if (links.includes(event.target as HTMLAnchorElement)) setNavMarker(event.target as HTMLAnchorElement);
  }, options);
  navigation.addEventListener('focusout', event => {
    if (!navigation.contains(event.relatedTarget as Node)) setNavMarker();
  }, options);
  stage.addEventListener('focusout', () => queueMicrotask(scheduleCollapse), options);

  function syncPreferences() {
    settings.forEach(button => {
      button.setAttribute('aria-pressed', String(document.documentElement.dataset[button.dataset.setting!] === button.value));
    });
  }
  settings.forEach(button => button.addEventListener('click', () => {
    const key = button.dataset.setting!;
    document.documentElement.dataset[key] = button.value;
    syncPreferences();
    try { localStorage.setItem(key, button.value); } catch {}
  }, options));
  syncPreferences();
  cleanups.push(press(stage.querySelectorAll<HTMLButtonElement>('button'), button => {
    if (reducedMotion.matches) return;
    animate(button, { scale: 0.94 }, { duration: timings.press });
    return () => { animate(button, { scale: 1 }, indicatorSpring); };
  }));

  function select(index: number, animateMarker = true) {
    selectedIndex = index;
    const selected = visible[index];
    results.forEach(row => row.classList.toggle('selected', row === selected));
    if (animateMarker) moveMarker(searchIndicator, selected, resultList);
    else if (selected) selected.prepend(searchIndicator);
    else searchIndicator.remove();
    if (selected) {
      const item = selected.getBoundingClientRect();
      const list = resultList.getBoundingClientRect();
      if (item.top < list.top) resultList.scrollTop += item.top - list.top;
      else if (item.bottom > list.bottom) resultList.scrollTop += item.bottom - list.bottom;
    }
    status.textContent = selected
      ? `${index + 1} of ${visible.length} · ${selected.querySelector('span')!.textContent}`
      : 'No matches. Try another search.';
  }
  try {
    const recent: string[] = JSON.parse(sessionStorage.getItem('recent') ?? '[]');
    const history = recent.filter(path => path !== location.pathname).slice(0, 3);
    sessionStorage.setItem('recent', JSON.stringify([location.pathname, ...history]));
    for (const path of history.reverse()) {
      const row = results.find(item => item.querySelector('a')!.pathname === path);
      if (!row) continue;
      row.querySelector('small')!.textContent = 'Recent';
      resultList.prepend(row);
    }
    results.splice(0, results.length, ...resultList.querySelectorAll('li'));
  } catch {}
  const email = resultList.querySelector<HTMLAnchorElement>('a[href^="mailto:"]')!;
  email.addEventListener('click', async event => {
    event.preventDefault();
    const address = email.href.slice(7);
    try {
      await navigator.clipboard.writeText(address);
      status.textContent = 'Email copied';
      if (!reducedMotion.matches) status.animate({ opacity: [0, 1] }, 200);
    } catch { status.textContent = address; }
  }, options);

  function filter(animateHeight = false) {
    const query = input.value.toLowerCase().trim().split(/\s+/);
    const update = () => {
      for (const row of results) row.hidden = !query.every(word => row.dataset.search!.includes(word));
      for (const row of results) {
        if (row.hidden) continue;
        const title = row.querySelector('a span')!;
        const value = title.textContent!;
        title.textContent = '';
        for (const word of value.split(/(\s+)/)) {
          const match = query.find(term => term && word.toLowerCase().includes(term));
          if (!match) { title.append(word); continue; }
          const start = word.toLowerCase().indexOf(match);
          const mark = document.createElement('mark');
          mark.textContent = word.slice(start, start + match.length);
          title.append(word.slice(0, start), mark, word.slice(start + match.length));
        }
      }
      visible = results.filter(row => !row.hidden);
      select(0, false);
    };
    if (animateHeight && !reducedMotion.matches) {
      animateLayout(stage, () => {
        update();
        if (visible.length) animate(visible.slice(0, 7), { opacity: [0.65, 1], y: [3, 0] }, { duration: 0.18, delay: stagger(0.018) });
      }, islandSpring);
    } else update();
  }
  function openSearch(from: HTMLElement) {
    if (state === 'search') return;
    const keep = state === 'appearance' || state === 'navigation' && (pinned || from === searchButton);
    searchReturn = { state: keep ? state : rest, focus: keep || !stage.contains(from) ? from : trigger };
    if (keep) pinned = true;
    input.value = '';
    filter();
    show('search');
  }
  function closeSearch() {
    show(searchReturn.state, searchReturn.focus);
  }
  searchButton.addEventListener('click', () => openSearch(searchButton), options);
  search.querySelector('[data-close-search]')!.addEventListener('click', closeSearch, options);
  shade.addEventListener('click', closeSearch, options);
  input.addEventListener('input', () => filter(true), options);
  input.addEventListener('keydown', event => {
    if (!visible.length || event.isComposing) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      select((selectedIndex + (event.key === 'ArrowDown' ? 1 : -1) + visible.length) % visible.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      visible[selectedIndex].querySelector('a')!.click();
    }
  }, options);
  cleanups.push(hover(results, row => {
    const index = visible.indexOf(row as HTMLLIElement);
    if (index >= 0) select(index);
  }));
  document.addEventListener('pointerdown', event => {
    if (state !== 'search' && state !== rest && !stage.contains(event.target as Node)) {
      closeNavigation(stage.contains(document.activeElement));
    }
  }, options);
  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (state === 'search') closeSearch();
      else openSearch(document.activeElement instanceof HTMLElement && document.activeElement !== document.body ? document.activeElement : trigger);
    } else if (event.key === 'Escape' && state !== rest) {
      event.preventDefault();
      if (state === 'search') closeSearch();
      else if (state === 'appearance') show('navigation', appearanceButton);
      else closeNavigation(true);
    } else if (event.key === 'Tab' && state === 'search') {
      const targets = [input, search.querySelector('button')!, ...visible.map(row => row.querySelector('a')!)];
      if (event.shiftKey && document.activeElement === targets[0]) {
        event.preventDefault();
        targets.at(-1)?.focus();
      } else if (!event.shiftKey && document.activeElement === targets.at(-1)) {
        event.preventDefault();
        input.focus();
      }
    }
  }, options);

  // Docking (desktop): past the first screen the top island tucks up and the rail slides in from the right edge.
  // CSS does the motion off html[data-docked]. Search still opens in the top island, which comes back for it.
  function dock() {
    const next = wide.matches && scrollY > 120;
    if (next === docked) return;
    docked = next;
    document.documentElement.toggleAttribute('data-docked', docked);
    rail.inert = !docked;
    stage.inert = docked && state !== 'search';
    if (docked && state === 'appearance') show(rest);
  }
  dock();
  addEventListener('scroll', dock, { passive: true, signal });
  rail.querySelector('[data-rail-mode]')!.addEventListener('click', () => {
    const mode = document.documentElement.dataset.mode === 'light' ? 'dark' : 'light';
    document.documentElement.dataset.mode = mode;
    try { localStorage.setItem('mode', mode); } catch {}
    syncPreferences();
  }, options);
  rail.querySelector('[data-rail-search]')!.addEventListener('click', event => openSearch(event.currentTarget as HTMLElement), options);

  const article = document.querySelector<HTMLElement>('article.reader .prose');
  const progress = stage.querySelector<HTMLElement>('.island-progress i');
  if (article && progress) {
    const reading = springValue<number>(0, { stiffness: 410, damping: 41 });
    cleanups.push(styleEffect(progress, { scaleX: reading }));
    const railProgress = rail.querySelector<HTMLElement>('.rail-progress i');
    if (railProgress) cleanups.push(styleEffect(railProgress, { scaleY: reading }));
    cleanups.push(scroll(value => reducedMotion.matches ? reading.jump(value) : reading.set(value), {
      target: article, offset: ['start 108px', 'end end'],
    }));
    cleanups.push(() => reading.stop());
  }

  return () => {
    clearTimeout(deferred);
    for (const cleanup of cleanups) cleanup();
    activeAnimation?.stop();
    exitAnimation?.stop();
    shadeAnimation?.stop();
    labelAnimation?.stop();
    radiusAnimation?.stop();
  };
}
