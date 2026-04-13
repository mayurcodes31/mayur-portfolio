/* ═══════════════════════════════════════════
   MAYUR SAKARIYA — script.js
═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── PRELOADER ── */
  const pre = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => pre.classList.add('done'), 1800);
  });
  // Fallback if load already fired
  setTimeout(() => pre.classList.add('done'), 2500);

  /* ── CUSTOM CURSOR ── */
  const cur  = document.getElementById('cur');
  const curF = document.getElementById('curF');
  let mx = 0, my = 0, fx = 0, fy = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cur.style.left  = mx + 'px';
    cur.style.top   = my + 'px';
  });
  (function loop() {
    fx += (mx - fx) * 0.1;
    fy += (my - fy) * 0.1;
    curF.style.left = fx + 'px';
    curF.style.top  = fy + 'px';
    requestAnimationFrame(loop);
  })();

  document.querySelectorAll('a, button, .proj-card, .skill-item, .ccard, .edu-card').forEach(el => {
    el.addEventListener('mouseenter', () => { cur.classList.add('hov'); curF.classList.add('hov'); });
    el.addEventListener('mouseleave', () => { cur.classList.remove('hov'); curF.classList.remove('hov'); });
  });

  /* ── HAMBURGER MENU ── */
  const ham    = document.getElementById('ham');
  const mobNav = document.getElementById('mobNav');
  ham.addEventListener('click', () => {
    ham.classList.toggle('open');
    mobNav.classList.toggle('open');
  });
  document.querySelectorAll('.mob-link').forEach(l => {
    l.addEventListener('click', () => {
      ham.classList.remove('open');
      mobNav.classList.remove('open');
    });
  });

  /* ── NAVBAR SCROLL ── */
  const nav = document.getElementById('nav');
  const btt = document.getElementById('btt');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
    btt.classList.toggle('show', window.scrollY > 500);
    highlightNav();
  });
  btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ── ACTIVE NAV ── */
  const sections = document.querySelectorAll('section[id]');
  const navAs    = document.querySelectorAll('.nav-ul li a');
  function highlightNav() {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    navAs.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }

  /* ── SMOOTH ANCHORS ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const t = document.querySelector(a.getAttribute('href'));
      if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ── TYPEWRITER ── */
  const phrases = [
    'Scalable REST APIs',
    'Laravel Applications',
    'Backend Systems',
    'Database Solutions',
    'CakePHP Projects',
    'PHP Web Apps'
  ];
  const el = document.getElementById('typed');
  let pi = 0, ci = 0, del = false;
  function type() {
    const ph = phrases[pi];
    el.textContent = del ? ph.slice(0, --ci) : ph.slice(0, ++ci);
    let sp = del ? 55 : 105;
    if (!del && ci === ph.length) { sp = 2200; del = true; }
    else if (del && ci === 0) { del = false; pi = (pi + 1) % phrases.length; sp = 350; }
    setTimeout(type, sp);
  }
  setTimeout(type, 2600);

  /* ── SCROLL REVEAL ── */
  const revObs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        e.target.style.transitionDelay = (i % 3) * 0.08 + 's';
        e.target.classList.add('in');
        revObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => revObs.observe(el));

  /* ── SKILL BARS ── */
  const barObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const fill = e.target.querySelector('.skfill');
        if (fill) fill.style.width = fill.dataset.w + '%';
        barObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.skill-item').forEach(el => barObs.observe(el));

  /* ── COUNTER ANIMATION ── */
  function animCounter(el, target) {
    let v = 0;
    const step = target / 60;
    const tick = () => {
      v = Math.min(v + step, target);
      el.textContent = Math.floor(v);
      if (v < target) requestAnimationFrame(tick);
    };
    tick();
  }
  const ctrObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.querySelectorAll('.counter').forEach(c => animCounter(c, +c.dataset.to));
        ctrObs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  const heroSection = document.getElementById('hero');
  if (heroSection) ctrObs.observe(heroSection);

  /* ── PROJECT CARD SHINE ── */
  document.querySelectorAll('.proj-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(108,99,255,0.06) 0%, #13131e 60%)`;
    });
    card.addEventListener('mouseleave', () => card.style.background = '');
  });

  /* ── CONTACT FORM ── */
  document.getElementById('sendBtn').addEventListener('click', () => {
    const n = document.getElementById('fn').value.trim();
    const e = document.getElementById('fe').value.trim();
    const s = document.getElementById('fs').value.trim();
    const m = document.getElementById('fm').value.trim();
    if (!n || !e || !s || !m) {
      alert('Please fill in all fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) {
      alert('Please enter a valid email address.');
      return;
    }
    document.getElementById('formOk').classList.remove('hidden');
    document.getElementById('fn').value = '';
    document.getElementById('fe').value = '';
    document.getElementById('fs').value = '';
    document.getElementById('fm').value = '';
    setTimeout(() => document.getElementById('formOk').classList.add('hidden'), 5000);
  });

  /* ── HERO PARALLAX GRID ── */
  const hgrid = document.querySelector('.hgrid');
  window.addEventListener('scroll', () => {
    if (hgrid) hgrid.style.transform = `translateY(${window.scrollY * 0.15}px)`;
  });

  console.log('%c Mayur Sakariya | Backend Engineer', 'color: #6c63ff; font-family: monospace; font-size: 14px; font-weight: bold;');
});
