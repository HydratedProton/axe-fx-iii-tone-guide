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
  let previousPair = [];
  let inView = false, paused = !!navigator.connection?.saveData;

  // Pause the background trace and panel LEDs behind the dialog and outside the viewport.
  const transport = document.createElement('button');
  transport.type = 'button';
  transport.className = 'trace-control';
  transport.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 6v12m7-12v12"/><path d="M8 5.5 18 12 8 18.5Z"/></svg>';
  function background() {
    const state = paused ? '播放波形与电平灯' : '暂停波形与电平灯';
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
      }
    }
  });
  if (observer) {
    rack.append(transport);
    observer.observe(rack);
  }

  // The front-panel meters are decorative. Only the LED positions are overlaid.
  const lamps = document.createElementNS(ns, 'svg');
  lamps.setAttribute('viewBox','0 0 1450 384');
  lamps.setAttribute('aria-hidden','true');
  lamps.classList.add('rack-lights');
  const columns = [919,948,963,986,1001,1023,1038,1083,1098,1121,1136,1158,1173,1196,1211];
  const offsets = [0,360,320,185,135,540,490,130,80,505,455,320,270,670,620];
  lamps.innerHTML = columns.map((x,i) =>
    '<rect x="'+(x-6.5)+'" y="63" width="13" height="57" rx="2" style="animation-delay:-'+offsets[i]+'ms"/>'
  ).join('') + '<rect class="tempo" x="912" y="148" width="13" height="11" rx="2"/>';
  rack.querySelector('.rack').append(lamps);

  const key = 'axe-atlas-icon-motion';
  let enabled = !navigator.connection?.saveData;
  try { enabled = localStorage.getItem(key) === null ? enabled : localStorage.getItem(key) === 'on'; } catch {}
  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'motion-toggle';
  toggle.setAttribute('role','switch');
  toggle.innerHTML = '图标动效<span aria-hidden="true"></span>';
  document.getElementById('count').after(toggle);
  const running = new Map(), queued = new Map(), visible = new Set();
  const lastPlay = new WeakMap();
  const canPlay = host => enabled && motionAllowed() && host.isConnected &&
    (detail.open ? detail.contains(host) && !(detail.classList.contains('ab-mode') && host.matches('.detail-art'))
                 : !detail.contains(host));
  const cancelQueue = host => {
    clearTimeout(queued.get(host));
    queued.delete(host);
  };
  function stop(host) {
    cancelQueue(host);
    const record = running.get(host);
    if (!record) return;
    running.delete(host);
    host.classList.remove('art-live');
    clearTimeout(record.timeout);
    for (const node of record.extras) node.remove();
  }
  function reset() {
    queued.forEach(timer=>clearTimeout(timer));
    queued.clear();
    for (const host of running.keys()) stop(host);
  }

  // The small pointer on a rack head can be only two pixels wide. Echo its
  // movement on a calibrated, temporary scale in the margin of the card.
  function instrument(board, meter) {
    const node = document.createElementNS(ns, 'svg');
    node.setAttribute('viewBox','-22 -22 44 44');
    node.setAttribute('aria-hidden','true');
    node.classList.add('instrument',meter?'gain-meter':'gain-dial');
    const ticks = Array.from({length:meter?11:15}, (_,i) =>
      '<path d="M0 -'+(i%2?16.5:15)+'V-19" transform="rotate('+(meter?i*12-60:i*18-126)+')"/>').join('');
    node.innerHTML = '<g>'+ticks+'</g>' + (meter ?
      '<path d="M-16 9v4h32V9"/><g class="index-needle"><path d="M0 0V-14"/><circle r="2" fill="currentColor"/></g>' :
      '<circle r="12.3" fill="currentColor" fill-opacity=".10"/><path class="index-needle" d="M0 -11V-4"/><path class="dial-track" d="M-14.6 10.58A18 18 0 1 1 14.6 10.58" pathLength="1"/>');
    board.append(node);
    return node;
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
  function play(host, manual=false) {
    if (!host || !canPlay(host)) return;
    cancelQueue(host);
    if (running.has(host)) {
      if (!manual || performance.now()-lastPlay.get(host)<480) return;
      stop(host);
    }
    const art = host.querySelector('.ink-art');
    if (!art) return;
    if (running.size>=5) {
      if (!manual) {
        // When two rows enter in quick succession, wait for a free slot.
        const first = running.keys().next().value;
        queue(host,Math.max(145,1960-performance.now()+lastPlay.get(first)));
        return;
      }
      stop(running.keys().next().value);
    }
    const block = (host.hash || location.hash).split('/')[1];
    const board = host.querySelector('.board');
    const extras = [];
    const paths = profiles[block];
    if (board && paths) {
      const clean = ['chorus','phaser','flanger','rotary','tremolo','enhancer'].includes(block) ? sweep : input;
      extras.push(scope(board,'signal-in',[clean]),scope(board,'signal-out',paths));
    } else if (board && ['amp','drive','compressor'].includes(block)) {
      extras.push(instrument(board,block==='compressor'));
    } else if (paths && host.matches('.detail-art')) {
      const bar = detail.querySelector('.dtop');
      const start = bar.firstElementChild;
      const free = bar.lastElementChild.offsetLeft - start.offsetLeft - start.offsetWidth;
      if (free >= 70) extras.push(scope(bar,'signal-head',paths));
    }
    // A fallback timeout also covers motion being cancelled by a browser preference.
    running.set(host,{extras,timeout:setTimeout(()=>stop(host),2350)});
    lastPlay.set(host,performance.now());
    if (manual) void art.getBoundingClientRect();
    host.classList.add('art-live');
  }
  function queue(host, delay) {
    if (!canPlay(host) || running.has(host) || queued.has(host)) return;
    queued.set(host,setTimeout(()=>{
      queued.delete(host);
      if (visible.has(host)) play(host);
    },delay));
  }

  // Observe the illustration itself, so on a phone it moves when it comes
  // into view, not when a long card's description finally scrolls onscreen.
  const previews = 'IntersectionObserver' in window && new IntersectionObserver(entries=>{
    let order=0;
    for (const {target,isIntersecting,intersectionRatio} of entries) {
      const host = target.closest(targetSelector);
      if (!host) continue;
      if (!host.isConnected || !isIntersecting || intersectionRatio<.32) {
        visible.delete(host);
        stop(host);
        continue;
      }
      visible.add(host);
      if (!canPlay(host) || performance.now()-(lastPlay.get(host)??-Infinity)<5500) continue;
      // Limit the number of concurrent entrances on large shelves.
      if (order<12) queue(host,135 + (order%4)*165 + Math.floor(order/4)*1960);
      order++;
    }
  }, {threshold:[0,.32]});

  function observeTree(node, removed) {
    if (!previews || node.nodeType!==1) return;
    const faces = node.matches('.ink-art') ? [node] : node.querySelectorAll('.ink-art');
    for (const face of faces) {
      const host = face.closest(targetSelector);
      if (!host) continue;
      if (removed) {
        previews.unobserve(face);
        visible.delete(host);
        stop(host);
      } else previews.observe(face);
    }
  }
  function syncToggle() {
    toggle.hidden=reduce.matches;
    document.documentElement.classList.toggle('icons-off',!enabled);
    toggle.setAttribute('aria-checked',String(enabled));
    toggle.title=enabled?'关闭图标动效':'开启图标动效';
  }
  toggle.addEventListener('click',()=>{
    enabled=!enabled;
    try { localStorage.setItem(key,enabled?'on':'off'); } catch {}
    syncToggle();
    reset();
    if (enabled) [...visible].filter(canPlay).slice(0,5).forEach((host,i)=>queue(host,i*150));
  });
  function connect() {
    if (!previews) return;
    const changes = new MutationObserver(records=>{
      for (const record of records) {
        for (const node of record.removedNodes) observeTree(node,true);
        for (const node of record.addedNodes) observeTree(node,false);
      }
    });
    for (const root of [document.getElementById('list'),detail]) {
      observeTree(root,false);
      changes.observe(root,{subtree:true,childList:true});
    }
  }

  document.addEventListener('pointerover',event=>{
    if (event.pointerType!=='mouse' && event.pointerType!=='pen') return;
    const host=event.target.closest(targetSelector);
    if (host && !host.contains(event.relatedTarget)) play(host,true);
  },{passive:true});
  document.addEventListener('focusin',event=>{
    if (event.target.matches(':focus-visible')) play(event.target.closest(targetSelector),true);
  });
  document.addEventListener('animationend',event=>{
    if (event.animationName==='atlas-gesture' && event.target.matches('.ink-art')) stop(event.target.closest(targetSelector));
  });
  detail.addEventListener('click',event=>{
    const face=event.target.closest('.detail-art');
    if (face) play(face,true);
  });

  function routeMotion() {
    const pair=detail.open?[...detail.querySelectorAll('.ab-title')].map(a=>a.hash):[];
    background();
    for(const host of [...running.keys(), ...queued.keys()]) if(!canPlay(host)) stop(host);
    if(pair.length===2 && previousPair[0]===pair[1] && previousPair[1]===pair[0]) {
      if (motionAllowed()) detail.querySelector('.ab-pick + .ab-duo')?.classList.add('pair-swap');
      detail.querySelector('.ab-pick a')?.focus({preventScroll:true});
    }
    previousPair=pair;
    if (!previews && detail.open && !pair.length) play(detail.querySelector('.detail-art'));
  }
  function visibility() {
    if (!motionAllowed()) {
      reset();
      detail.querySelector('.pair-swap')?.classList.remove('pair-swap');
    }
    syncToggle();
    background();
  }
  window.addEventListener('hashchange',routeMotion);
  detail.addEventListener('close',()=>{ if (!detail.open) routeMotion(); });
  document.addEventListener('visibilitychange',visibility);
  reduce.addEventListener('change',visibility);
  syncToggle();
  routeMotion();
  if (document.readyState==='complete') connect();
  else window.addEventListener('load',connect,{once:true});
})();
