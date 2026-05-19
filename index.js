/* ── CURSOR ── */
const dot = document.getElementById('cur-dot');
const ring = document.getElementById('cur-ring');
let mx = 0, my = 0, rx = 0, ry = 0;
 
window.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  dot.style.left = mx + 'px';
  dot.style.top = my + 'px';
});
 
(function loop() {
  rx += (mx - rx) * .12;
  ry += (my - ry) * .12;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(loop);
})();
 
/* ── PARTICLES ── */
(function () {
  const cv = document.getElementById('pcv');
  const ctx = cv.getContext('2d');
  let W, H, pts = [];
 
  function rsz() {
    W = cv.width = window.innerWidth;
    H = cv.height = window.innerHeight;
  }
  rsz();
  window.addEventListener('resize', rsz);
 
  const cols = ['#7c3aed', '#06b6d4', '#a855f7', '#14b8a6'];
  for (let i = 0; i < 72; i++) {
    pts.push({
      x: Math.random() * 9999 % window.innerWidth,
      y: Math.random() * 9999 % window.innerHeight,
      r: Math.random() * 1.8 + .4,
      dx: (Math.random() - .5) * .45,
      dy: (Math.random() - .5) * .45,
      c: cols[i % 4],
      a: Math.random() * .55 + .2
    });
  }
 
  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.c;
      ctx.globalAlpha = p.a;
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > W) p.dx *= -1;
      if (p.y < 0 || p.y > H) p.dy *= -1;
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j];
        const dx = p.x - q.x, dy = p.y - q.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = 'rgba(124,58,237,' + (0.07 * (1 - d / 130)) + ')';
          ctx.lineWidth = .5;
          ctx.globalAlpha = 1;
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }
  draw();
})();
 
/* ── TYPED TEXT ── */
(function () {
  const phrases = [
    'Passionate about Web Dev',
    'ECE Graduate · 2025',
    'Problem Solver & Learner',
    'Building with HTML, CSS & JS'
  ];
  let pi = 0, ci = 0, del = false;
  const el = document.getElementById('ttext');
 
  function tick() {
    const ph = phrases[pi];
    if (!del) {
      el.textContent = ph.slice(0, ++ci);
      if (ci === ph.length) { del = true; setTimeout(tick, 1600); return; }
      setTimeout(tick, 70);
    } else {
      el.textContent = ph.slice(0, --ci);
      if (ci === 0) { del = false; pi = (pi + 1) % phrases.length; setTimeout(tick, 400); return; }
      setTimeout(tick, 35);
    }
  }
  setTimeout(tick, 1200);
})();
 
/* ── HAMBURGER MENU ── */
const ham = document.getElementById('ham');
const navL = document.getElementById('navL');
 
ham.addEventListener('click', () => {
  ham.classList.toggle('open');
  navL.classList.toggle('open');
});
 
navL.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    ham.classList.remove('open');
    navL.classList.remove('open');
  });
});
 
/* ── INTERSECTION OBSERVER (fade/slide in) ── */
const io = new IntersectionObserver(es => {
  es.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('v');
      io.unobserve(e.target);
    }
  });
}, { threshold: .1 });
 
document.querySelectorAll('.fi,.sl,.sr').forEach((el, i) => {
  el.style.transitionDelay = (i % 5) * .1 + 's';
  io.observe(el);
});
 
/* ── SKILL BARS ── */
const bio2 = new IntersectionObserver(es => {
  es.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.bar-fill').forEach(f => {
        setTimeout(() => { f.style.width = f.dataset.w + '%'; }, 200);
      });
      bio2.unobserve(e.target);
    }
  });
}, { threshold: .3 });
 
const bp = document.getElementById('barParent');
if (bp) bio2.observe(bp);
 
/* ── TILT EFFECT ── */
document.querySelectorAll('.tilt').forEach(c => {
  c.addEventListener('mousemove', e => {
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    c.querySelector('.tilt-in').style.transform =
      `rotateY(${x * 12}deg) rotateX(${-y * 12}deg) scale(1.02)`;
  });
  c.addEventListener('mouseleave', () => {
    c.querySelector('.tilt-in').style.transform = 'rotateY(0) rotateX(0) scale(1)';
  });
});
 
/* ── SCROLL TO TOP BUTTON ── */
const stb = document.getElementById('stb');
window.addEventListener('scroll', () => {
  stb.classList.toggle('show', scrollY > 400);
});
 
/* ── ACTIVE NAV HIGHLIGHT ── */
const secs = document.querySelectorAll('section');
const nas = document.querySelectorAll('.nav-links a');
 
window.addEventListener('scroll', () => {
  let cur = '';
  secs.forEach(s => { if (scrollY >= s.offsetTop - 140) cur = s.id; });
  nas.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + cur ? 'var(--white)' : '';
  });
});
 
/* ── CONTACT FORM ── */
function sendMsg() {
  let ok = true;
  const n = document.getElementById('fn');
  const e = document.getElementById('fe');
  const s = document.getElementById('fs');
  const m = document.getElementById('fm');
 
  const err = (id, v) => document.getElementById(id).classList.toggle('show', v);
 
  if (!n.value.trim()) { err('fn-e', true); ok = false; } else err('fn-e', false);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.value.trim())) { err('fe-e', true); ok = false; } else err('fe-e', false);
  if (!s.value.trim()) { err('fs-e', true); ok = false; } else err('fs-e', false);
  if (!m.value.trim()) { err('fm-e', true); ok = false; } else err('fm-e', false);
 
  if (ok) {
    document.getElementById('smsg').classList.add('show');
    n.value = e.value = s.value = m.value = '';
    setTimeout(() => document.getElementById('smsg').classList.remove('show'), 5000);
  }
}
 
// Make sendMsg globally accessible (called via onclick in HTML)
window.sendMsg = sendMsg;