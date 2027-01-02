(() => {
  const KAR = { yogunluk: 14000, hiz: 1, boyut: 1 }; // yogunluk küçüldükçe kar artar
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer:fine)').matches;

  // logo.png yüklenmişse "M" yerine onu göster
  const logo = new Image();
  logo.onload = () => {
    document.querySelectorAll('.brand-mark,.console-icon').forEach(el => {
      const img = new Image(); img.src = 'logo.png'; img.alt = '';
      img.style.cssText = 'width:100%;height:100%;object-fit:cover;border-radius:inherit';
      el.replaceChildren(img); el.style.overflow = 'hidden';
    });
    const icon = document.querySelector('link[rel="icon"]');
    if (icon) { icon.type = 'image/png'; icon.href = 'logo.png'; }
  };
  logo.src = 'logo.png';

  // Okuma ilerleme çubuğu
  const bar = document.body.appendChild(Object.assign(document.createElement('div'), { id: 'progress' }));
  const progress = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener('scroll', progress, { passive: true }); progress();

  if (location.hash === '#ara') document.getElementById('commandSearch')?.focus();

  // Kartlarda imleci izleyen ışık
  if (fine) document.querySelectorAll('.feature-card,.platform-card,.status-metric,.metric,.module-row,.setting-row,.workflow-main,.workflow-side,.security-console,.ai-card,.plus-card,.doc-card,.faq-item,.log-chip,.security-module').forEach(card => {
    card.classList.add('spot');
    const light = card.appendChild(Object.assign(document.createElement('span'), { className: 'spotlight' }));
    light.setAttribute('aria-hidden', 'true');
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty('--x', x + 'px'); card.style.setProperty('--y', y + 'px');
      if (!still) {
        card.style.setProperty('--rx', ((.5 - y / r.height) * 6) + 'deg');
        card.style.setProperty('--ry', ((x / r.width - .5) * 6) + 'deg');
      }
    });
  });

  if (still) return;

  document.querySelectorAll('.button,.nav-discord').forEach(b => b.addEventListener('pointerdown', e => {
    const r = b.getBoundingClientRect(), dot = document.createElement('span');
    dot.className = 'ripple'; dot.style.left = e.clientX - r.left + 'px'; dot.style.top = e.clientY - r.top + 'px';
    b.append(dot); setTimeout(() => dot.remove(), 650);
  }));

  // Sayaçlar
  document.querySelectorAll('[data-count]').forEach(el => {
    const end = Number(el.dataset.count), t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });

  // Terminalde yazı efekti
  const code = document.querySelector('.console-command code');
  if (code) {
    const words = ['mv!menu', 'mv!ban @üye', 'mv!sor', 'mv!ayarlar'];
    const notes = ['interaktif kontrol menüsü', 'üyeyi yasaklar', "AI'a soru sor", 'sunucu ayarları'], note = code.nextElementSibling;
    let w = 0, n = words[0].length, dir = -1;
    const type = () => {
      n += dir; code.textContent = words[w].slice(0, n);
      let wait = dir > 0 ? 90 : 45;
      if (n === 0) { dir = 1; w = (w + 1) % words.length; note.textContent = notes[w]; }
      else if (dir > 0 && n === words[w].length) { dir = -1; wait = 1800; }
      setTimeout(type, wait);
    };
    setTimeout(type, 2000);
  }

  // Full-screen page transition for same-origin navigation.
  const transition = document.createElement('div');
  transition.className = 'page-transition';
  transition.setAttribute('aria-hidden', 'true');
  const transitionCore = document.createElement('div');
  transitionCore.className = 'page-transition-core';
  const transitionMark = document.createElement('span');
  transitionMark.className = 'page-transition-mark';
  transitionMark.textContent = 'M';
  const transitionLabel = document.createElement('span');
  transitionLabel.className = 'page-transition-label';
  transitionLabel.textContent = 'MORVETH / CONTROL TRANSFER';
  const transitionLine = document.createElement('span');
  transitionLine.className = 'page-transition-line';
  transitionCore.append(transitionMark, transitionLabel, transitionLine);
  transition.append(transitionCore);
  document.body.append(transition);

  let navigationTimer = 0;
  document.addEventListener('click', event => {
    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!link || event.defaultPrevented || document.body.classList.contains('leaving') ||
        link.target || link.hasAttribute('download') || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    let destination;
    try { destination = new URL(link.href, location.href); } catch (_) { return; }
    if (destination.origin !== location.origin || !['http:', 'https:'].includes(destination.protocol)) return;
    if (destination.pathname === location.pathname && destination.search === location.search) return;

    event.preventDefault();
    document.body.classList.add('leaving');
    transition.classList.add('is-active');
    navigationTimer = window.setTimeout(() => location.assign(destination.href), 410);
  });

  addEventListener('pageshow', () => {
    window.clearTimeout(navigationTimer);
    document.body.classList.remove('leaving');
    transition.classList.remove('is-active');
  });

  // Yazıların arkasında yumuşak kar.
  const canvas = document.getElementById('snow'), ctx = canvas?.getContext('2d');
  if (!ctx) return;
  let W, H, flakes;
  const flake = () => ({
    x: Math.random() * W, y: Math.random() * H,
    r: (1 + Math.random() * 3) * KAR.boyut,
    v: (.25 + Math.random() * .6) * KAR.hiz,
    p: Math.random() * 6.28, a: .2 + Math.random() * .5
  });
  const resize = () => {
    const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    canvas.width = W * d; canvas.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    flakes = Array.from({ length: Math.min(140, Math.floor(W * H / KAR.yogunluk)) }, flake);
  };
  const draw = () => {
    ctx.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.y += f.v; f.p += .01; f.x += Math.sin(f.p) * .35;
      if (f.y > H + 6) { f.y = -6; f.x = Math.random() * W; }
      const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 1.8);
      g.addColorStop(0, `rgba(255,245,247,${f.a})`); g.addColorStop(1, 'rgba(255,245,247,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(f.x, f.y, f.r * 1.8, 0, 6.29); ctx.fill();
    }
    requestAnimationFrame(draw);
  };
  addEventListener('resize', resize, { passive: true }); resize(); draw();
})();
