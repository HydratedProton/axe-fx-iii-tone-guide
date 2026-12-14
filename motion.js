// Progressive enhancement. The catalog, links, zoom and comparison work without this file.
(() => {
  'use strict';
  const detail = document.getElementById('detail');
  const home = document.getElementById('home');
  const rack = home.querySelector('figure');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const motionAllowed = () => !reduce.matches && !document.hidden;
  const targetSelector = '.card, .shelf-card, .illustrated-row, .ab-title, .detail-art';
  const ns = 'http://www.w3.org/2000/svg';
  let playing = null, previousPair = [], previousArt = null;
  let inView = false, paused = !!navigator.connection?.saveData;

  // One composited background layer. Stop it under the modal and outside the viewport.
  const transport = document.createElement('button');
  transport.type = 'button';
  transport.className = 'trace-control';
  transport.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 6v12m7-12v12"/><path d="M8 5.5 18 12 8 18.5Z"/></svg>';
  function background() {
    const state = paused ? '播放背景波形' : '暂停背景波形';
    transport.title = state;
    transport.setAttribute('aria-label', state);
    transport.classList.toggle('paused', paused);
    rack.classList.toggle('trace-live', motionAllowed() && inView && !paused && !detail.open && !home.hidden);
  }
  transport.addEventListener('click', () => { paused = !paused; background(); });
  const observer = 'IntersectionObserver' in window && new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.target === rack) {
        inView = entry.isIntersecting;
        background();
      } else if (!entry.isIntersecting && entry.target === playing) stop();
    }
  });
  if (observer) {
    rack.append(transport);
    observer.observe(rack);
  }

  // Inputs and outputs are schematic, not measurements. Keep the original drawing visible.
  const input = 'M0 15H6l3-5 4 13 4-19 4 18 4-11 3 4H50';
  const echoes = 'M0 15H3l2-12 3 23 3-15 2 4h7l2-8 3 15 3-10 2 3h7l2-4 3 8 2-5 2 1h4';
  const sweep = 'M0 15Q6 0 12 15T24 15T36 15T48 15H50';
  const modulation = [sweep, 'M0 16Q9 29 15 15T29 15T39 15T47 15H50'];
  const tail = 'M0 15H3l2-12 2 24 2-19 2 14 2-18 2 18 2-12 2 8 2-10 2 12 2-8 2 7 2-7 2 5 2-4 2 5 2-5 2 3 2-2 2 2 2-2 2 1H50';
  const profiles = {
    delay:[echoes], megatap:[echoes], multitap:[echoes], tentap:[echoes], plex:[echoes,tail],
    reverb:[tail], chorus:modulation,
    phaser:[sweep, 'M0 21Q3 23 9 14T21 14T33 14T45 14Q48 19 50 21'],
    flanger:[sweep, 'M0 16Q6 3 12 16T25 16T40 16Q46 28 50 21'],
    rotary:['M0 15Q4 6 8 15T16 15Q22 -6 28 15T40 15Q45 5 50 15'],
    tremolo:['M0 15q3-22 6 0t6 0q3-10 6 0t6 0q3-4 6 0t6 0q3-16 6 0t6 0h2'],
    enhancer:[sweep,'M0 15Q6 30 12 15T24 15T36 15T48 15H50']
  };
  function scope(container, position, paths) {
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox','-1 0 52 30');
    svg.setAttribute('preserveAspectRatio','none');
    svg.setAttribute('aria-hidden','true');
    svg.classList.add('signal-trace', position);
    for (const d of paths) {
      const path = document.createElementNS(ns, 'path');
      path.setAttribute('pathLength','1');
      path.setAttribute('d',d);
      svg.append(path);
    }
    if (position === 'signal-head') container.lastElementChild.before(svg);
    else container.append(svg);
    return svg;
  }
  const traces = [];
  function stop() {
    if (!playing) return;
    if (observer) observer.unobserve(playing);
    playing.classList.remove('art-live','meter-live');
    playing = null;
    while (traces.length) traces.pop().remove();
  }
  function play(host) {
    if (!host || !motionAllowed() || host === playing || (detail.open && !detail.contains(host))) return;
    const art = host.querySelector('.ink-art');
    if (!art) return;
    stop();
    const block = (host.hash || location.hash).split('/')[1];
    const meter = ['rta','tremolo','out'].includes(block);
    const ref = (art.querySelector('use')?.getAttribute('href') || '')
      .replace(/^.*?art\//,'').replace(/^#offline-/,'').replace(/\.svg[^#]*#/,'-');
    // A static cabinet or schematic doesn't need an animation timeline.
    if (!meter && !profiles[block] && !['mixer','looper','compressor'].includes(block) &&
        !/^(?:amps|effects|vintage-fx)-(?!cab-)/.test(ref)) return;
    const paths = profiles[block];
    const board = host.querySelector('.board');
    if (paths && board) {
      traces.push(scope(board, 'signal-in', [['chorus','phaser','flanger','rotary','tremolo','enhancer'].includes(block) ? sweep : input]),
                  scope(board, 'signal-out', paths));
    } else if (paths && host.matches('.detail-art')) {
      const bar = detail.querySelector('.dtop');
      const start = bar.firstElementChild;
      const free = bar.lastElementChild.offsetLeft - start.offsetLeft - start.offsetWidth;
      if (free >= 48) traces.push(scope(bar, 'signal-head', paths));
    }
    playing = host;
    if (observer) observer.observe(host);
    host.classList.add('art-live');
    if (meter) host.classList.add('meter-live');
  }

  // Touch scroll never starts a preview. Tapping opens the sheet, where the same cue plays.
  document.addEventListener('pointerover', event => {
    if (event.pointerType !== 'mouse') return;
    const host = event.target.closest(targetSelector);
    if (host && !host.contains(event.relatedTarget)) play(host);
  }, {passive:true});
  document.addEventListener('focusin', event => {
    if (event.target.matches(':focus-visible')) play(event.target.closest(targetSelector));
  });
  document.addEventListener('animationend', event => {
    if (['atlas-dial','atlas-meter'].includes(event.animationName) && playing?.contains(event.target)) stop();
  });
  detail.addEventListener('click', event => {
    const art = event.target.closest('.detail-art');
    if (art) play(art);
  });

  // The router replaces the two links synchronously. Only reverse pairs should cross over.
  function routeMotion() {
    const art = detail.open && detail.querySelector('.detail-art');
    const pair = detail.open ? [...detail.querySelectorAll('.ab-title')].map(a => a.hash) : [];
    background();
    stop();
    if (pair.length === 2 && previousPair[0] === pair[1] && previousPair[1] === pair[0]) {
      if (motionAllowed()) detail.querySelector('.ab-pick + .ab-duo')?.classList.add('pair-swap');
      detail.querySelector('.ab-pick a')?.focus({preventScroll:true});
    } else if (art && !pair.length) {
      const nextArt = art.querySelector('use')?.getAttribute('href');
      if (nextArt !== previousArt) play(art);
    }
    previousPair = pair;
    previousArt = art && !pair.length ? art.querySelector('use')?.getAttribute('href') : null;
  }
  function visibility() {
    if (!motionAllowed()) {
      stop();
      detail.querySelector('.pair-swap')?.classList.remove('pair-swap');
    }
    background();
  }
  window.addEventListener('hashchange', routeMotion);
  detail.addEventListener('close', () => { if (!detail.open) routeMotion(); });
  document.addEventListener('visibilitychange', visibility);
  reduce.addEventListener('change', visibility);
  routeMotion();
})();
