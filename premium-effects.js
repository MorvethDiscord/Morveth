/* MORVETH PREMIUM MOTION PACK · 2027 */
(() => {
  'use strict';
  if (window.__MORVETH_PREMIUM_EFFECTS__) return;
  window.__MORVETH_PREMIUM_EFFECTS__ = true;

  const body = document.body;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Build a branded transition layer without relying on inline page markup.
  const transition = document.createElement('div');
  transition.className = 'mv-page-transition';
  transition.setAttribute('aria-hidden', 'true');
  const transitionCore = document.createElement('div');
  transitionCore.className = 'mv-transition-core';
  const mark = document.createElement('span');
  mark.className = 'mv-transition-mark';
  mark.textContent = 'M';
  const label = document.createElement('span');
  label.className = 'mv-transition-label';
  label.textContent = 'MORVETH / SYSTEM TRANSFER';
  const line = document.createElement('span');
  line.className = 'mv-transition-line';
  transitionCore.append(mark, label, line);
  transition.append(transitionCore);
  body.append(transition);

  if (!reducedMotion) {
    transition.classList.add('is-entering');
    window.setTimeout(() => transition.classList.remove('is-entering'), 900);
  }

  let navigationTimer = 0;
  document.addEventListener('click', event => {
    const source = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!source || event.defaultPrevented || source.target || source.hasAttribute('download') ||
        source.hasAttribute('data-no-transition') || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
        body.classList.contains('mv-page-leaving')) return;

    let destination;
    try { destination = new URL(source.href, location.href); } catch (_) { return; }
    if (destination.origin !== location.origin ||
        (destination.pathname === location.pathname && destination.search === location.search)) return;

    if (reducedMotion) return;
    event.preventDefault();
    body.classList.add('mv-page-leaving');
    transition.classList.remove('is-entering');
    transition.classList.add('is-leaving');
    navigationTimer = window.setTimeout(() => location.assign(destination.href), 470);
  }, true);

  window.addEventListener('pageshow', () => {
    window.clearTimeout(navigationTimer);
    body.classList.remove('mv-page-leaving');
    transition.classList.remove('is-leaving', 'is-entering');
  });

  // Custom cursor with a delayed ring, multiple trail particles and click pulses.
  if (finePointer && !reducedMotion) {
    const cursor = document.createElement('div');
    cursor.className = 'mv-cursor';
    cursor.setAttribute('aria-hidden', 'true');

    const trails = [];
    for (let i = 0; i < 4; i++) {
      const trail = document.createElement('span');
      trail.className = 'mv-cursor-trail';
      cursor.append(trail);
      trails.push(trail);
    }
    const ring = document.createElement('span');
    ring.className = 'mv-cursor-ring';
    const dot = document.createElement('span');
    dot.className = 'mv-cursor-dot';
    cursor.append(ring, dot);
    body.append(cursor);

    const state = {
      x: innerWidth / 2, y: innerHeight / 2,
      ringX: innerWidth / 2, ringY: innerHeight / 2,
      points: trails.map(() => ({ x: innerWidth / 2, y: innerHeight / 2 })),
      active: false, frame: 0
    };

    const place = (node, x, y) => {
      // Keep pointer coordinates separate from CSS transforms/scales.
      // This prevents hover/click animations from replacing the position transform.
      node.style.left = x + 'px';
      node.style.top = y + 'px';
    };

    const drawCursor = () => {
      state.ringX += (state.x - state.ringX) * .18;
      state.ringY += (state.y - state.ringY) * .18;
      place(dot, state.x, state.y);
      place(ring, state.ringX, state.ringY);

      let followX = state.x, followY = state.y;
      state.points.forEach((point, index) => {
        point.x += (followX - point.x) * (.34 - index * .035);
        point.y += (followY - point.y) * (.34 - index * .035);
        place(trails[index], point.x, point.y);
        followX = point.x;
        followY = point.y;
      });
      state.frame = requestAnimationFrame(drawCursor);
    };

    document.addEventListener('pointermove', event => {
      state.x = event.clientX;
      state.y = event.clientY;
      state.active = true;
      cursor.classList.add('is-visible');
      body.classList.remove('mv-cursor-hidden');
      document.documentElement.style.setProperty('--mx', event.clientX + 'px');
      document.documentElement.style.setProperty('--my', event.clientY + 'px');

      const hero = event.target instanceof Element ? event.target.closest('.hero-visual') : null;
      if (hero) {
        const bounds = hero.getBoundingClientRect();
        const dx = (event.clientX - bounds.left) / bounds.width - .5;
        const dy = (event.clientY - bounds.top) / bounds.height - .5;
        hero.style.setProperty('--mv-console-x', (dx * 7).toFixed(2) + 'px');
        hero.style.setProperty('--mv-console-y', (dy * 7).toFixed(2) + 'px');
      }
    }, { passive: true });

    document.addEventListener('pointerover', event => {
      const target = event.target instanceof Element ? event.target.closest('a,button,[role="button"],summary,select,.platform-card,.feature-card') : null;
      body.classList.toggle('mv-cursor-hover', Boolean(target));
    }, { passive: true });

    document.addEventListener('pointerout', event => {
      if (event.relatedTarget == null) {
        body.classList.add('mv-cursor-hidden');
        body.classList.remove('mv-cursor-hover');
      }
    }, { passive: true });

    document.addEventListener('pointerdown', event => {
      body.classList.add('mv-cursor-press');
      const burst = document.createElement('span');
      burst.className = 'mv-click-burst';
      burst.style.left = event.clientX + 'px';
      burst.style.top = event.clientY + 'px';
      body.append(burst);
      window.setTimeout(() => burst.remove(), 620);
      window.setTimeout(() => body.classList.remove('mv-cursor-press'), 150);
    }, { passive: true });

    body.classList.add('mv-cursor-on');
    drawCursor();
    window.addEventListener('blur', () => body.classList.add('mv-cursor-hidden'));
    window.addEventListener('focus', () => body.classList.remove('mv-cursor-hidden'));
  }

  // Magnetic pull on primary actions; the native transform remains untouched.
  if (finePointer && !reducedMotion) {
    document.querySelectorAll('.button-primary,.nav-discord,.status-refresh,.platform-card-link').forEach(element => {
      element.classList.add('mv-magnetic');
      element.addEventListener('pointermove', event => {
        const rect = element.getBoundingClientRect();
        const x = (event.clientX - rect.left - rect.width / 2) / rect.width;
        const y = (event.clientY - rect.top - rect.height / 2) / rect.height;
        element.style.setProperty('--mv-mag-x', (x * 5).toFixed(2) + 'px');
        element.style.setProperty('--mv-mag-y', (y * 5).toFixed(2) + 'px');
      });
      element.addEventListener('pointerleave', () => {
        element.style.setProperty('--mv-mag-x', '0px');
        element.style.setProperty('--mv-mag-y', '0px');
      });
    });
  }

  // Smooth spotlight positioning for the existing card-light layers.
  if (finePointer) {
    document.querySelectorAll('.spot').forEach(card => {
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--x', (event.clientX - rect.left) + 'px');
        card.style.setProperty('--y', (event.clientY - rect.top) + 'px');
      }, { passive: true });
    });
  }
})();