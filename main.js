/* ============================================================
   HARIEN SWATHAYA K — PORTFOLIO  |  main.js
   ============================================================ */

/* ===== PAGE LOADER ===== */
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('gone'), 600);
});

/* ===== ANIMATED MOVING BACKGROUND (Canvas Particles) ===== */
(function () {
  const canvas = document.getElementById('bgCanvas');
  const ctx = canvas.getContext('2d');
  let W, H;
  const particles = [];
  const DARK_COLORS  = ['rgba(167,139,250,', 'rgba(34,211,238,', 'rgba(244,114,182,'];
  const LIGHT_COLORS = ['rgba(130,100,220,', 'rgba(20,170,200,',  'rgba(200,80,140,'];

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(true); }
    reset(init) {
      this.x     = Math.random() * W;
      this.y     = init ? Math.random() * H : H + 20;
      this.r     = Math.random() * 2 + 0.5;
      this.vx    = (Math.random() - 0.5) * 0.4;
      this.vy    = -(Math.random() * 0.6 + 0.1);
      this.alpha = Math.random() * 0.5 + 0.1;
      const isDark = document.documentElement.dataset.theme === 'dark';
      const cols   = isDark ? DARK_COLORS : LIGHT_COLORS;
      this.color   = cols[Math.floor(Math.random() * cols.length)];
      this.life    = 0;
      this.maxLife = Math.random() * 300 + 200;
    }
    update() {
      this.x += this.vx + Math.sin(this.life * 0.02) * 0.3;
      this.y += this.vy;
      this.life++;
      if (this.y < -20 || this.life > this.maxLife) this.reset(false);
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.color + (this.alpha * (1 - this.life / this.maxLife) * 2) + ')';
      ctx.fill();
    }
  }

  for (let i = 0; i < 120; i++) particles.push(new Particle());

  function drawLines() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 80) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(167,139,250,${(1 - dist / 80) * 0.12})`;
          ctx.lineWidth   = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawLines();
    requestAnimationFrame(animate);
  }
  animate();
})();

/* ===== THEME TOGGLE ===== */
const themeBtn  = document.getElementById('themeBtn');
const themeIcon = document.getElementById('themeIcon');
let dark = true;

themeBtn.addEventListener('click', () => {
  dark = !dark;
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  themeIcon.className = dark ? 'fas fa-moon t-icon' : 'fas fa-sun t-icon';
  themeIcon.style.animation = 'themeSwitch 0.4s ease';
  setTimeout(() => (themeIcon.style.animation = ''), 400);
});

/* ===== CUSTOM CURSOR ===== */
const cur  = document.getElementById('cursor');
const curF = document.getElementById('cursorF');
let mx = 0, my = 0, fx = 0, fy = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cur.style.left = mx + 'px';
  cur.style.top  = my + 'px';
});

(function trackFollower() {
  fx += (mx - fx) * 0.12;
  fy += (my - fy) * 0.12;
  curF.style.left = fx + 'px';
  curF.style.top  = fy + 'px';
  requestAnimationFrame(trackFollower);
})();

document.querySelectorAll('a, button, .filter-btn, .tech-item, .project-card, .service-card')
  .forEach(el => {
    el.addEventListener('mouseenter', () => { cur.classList.add('h');  curF.classList.add('h');  });
    el.addEventListener('mouseleave', () => { cur.classList.remove('h'); curF.classList.remove('h'); });
  });

/* ===== NAVBAR ===== */
const navbar     = document.getElementById('navbar');
const menuToggle = document.getElementById('menuToggle');
const navLinksEl = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', scrollY > 60);
  updateNav();
  document.getElementById('backToTop').classList.toggle('visible', scrollY > 400);
});

menuToggle.addEventListener('click', () => {
  navLinksEl.classList.toggle('open');
  menuToggle.classList.toggle('open');
});

navLinksEl.querySelectorAll('.nav-link').forEach(l =>
  l.addEventListener('click', () => {
    navLinksEl.classList.remove('open');
    menuToggle.classList.remove('open');
  })
);

function updateNav() {
  const sp = scrollY + 120;
  document.querySelectorAll('section[id]').forEach(s => {
    const lnk = document.querySelector(`.nav-link[href="#${s.id}"]`);
    if (lnk) lnk.classList.toggle('active', sp >= s.offsetTop && sp < s.offsetTop + s.offsetHeight);
  });
}

/* ===== PARALLAX — MOUSE ===== */
document.addEventListener('mousemove', e => {
  const xR = (e.clientX / window.innerWidth  - 0.5);
  const yR = (e.clientY / window.innerHeight - 0.5);
  document.querySelectorAll('.parallax-layer').forEach(el => {
    const d = parseFloat(el.dataset.depth) || 0.2;
    el.style.transform = `translate(${xR * d * 60}px, ${yR * d * 60}px)`;
  });
});

/* ===== PARALLAX — SCROLL ===== */
window.addEventListener('scroll', () => {
  const sy = scrollY;
  const o1 = document.querySelector('.orb-1');
  const o2 = document.querySelector('.orb-2');
  const o3 = document.querySelector('.orb-3');
  if (o1) o1.style.transform += ` translateY(${sy * 0.15}px)`;
  if (o2) o2.style.transform += ` translateY(${-sy * 0.1}px)`;
  if (o3) o3.style.transform += ` translateY(${sy * 0.08}px)`;
});

/* ===== TYPING EFFECT ===== */
const roles = ['Full-Stack Developer', 'UI/UX Enthusiast', 'IT Student', 'Problem Solver', 'Open Source Contributor'];
let ri = 0, ci = 0, isDeleting = false;
const typingEl = document.getElementById('typingText');

function type() {
  const current = roles[ri];
  typingEl.textContent = isDeleting
    ? current.substring(0, ci - 1)
    : current.substring(0, ci + 1);
  isDeleting ? ci-- : ci++;

  if (!isDeleting && ci === current.length) {
    isDeleting = true;
    setTimeout(type, 1800);
    return;
  }
  if (isDeleting && ci === 0) {
    isDeleting = false;
    ri = (ri + 1) % roles.length;
  }
  setTimeout(type, isDeleting ? 55 : 85);
}
type();

/* ===== REVEAL ON SCROLL ===== */
const revObs = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      const delay = parseFloat(en.target.style.transitionDelay) || 0;
      setTimeout(() => en.target.classList.add('visible'), delay * 1000);
      revObs.unobserve(en.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

document.querySelectorAll('.reveal, .reveal-right, .reveal-left, .reveal-scale').forEach(el => {
  if (!el.style.transitionDelay) {
    const parent   = el.parentElement;
    const siblings = parent
      ? Array.from(parent.children).filter(c => c.classList.contains('reveal') || c.classList.contains('reveal-scale'))
      : [];
    const idx = siblings.indexOf(el);
    if (idx > 0 && !el.dataset.noDelay) el.style.transitionDelay = (idx * 0.1) + 's';
  }
  revObs.observe(el);
});

/* ===== SKILL BARS ===== */
new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.querySelectorAll('.bar-fill').forEach(b => (b.style.width = b.dataset.width + '%'));
    }
  });
}, { threshold: 0.3 }).observe(document.querySelector('.skills-block') || document.body);

/* ===== PROJECT FILTER ===== */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.project-card').forEach(c => {
      const show = f === 'all' || c.dataset.category === f;
      if (show) {
        c.classList.remove('hidden');
        c.classList.add('filtering');
        setTimeout(() => c.classList.remove('filtering'), 350);
      } else {
        c.classList.add('hidden');
      }
    });
  });
});

/* ===== CONTACT FORM ===== */
const form = document.getElementById('contactForm');

function showErr(id, msg) {
  const el = document.getElementById(id + 'Error');
  if (el) el.textContent = msg;
}
function clearErrs() {
  ['name', 'email', 'subject', 'message'].forEach(f => showErr(f, ''));
}
function validateForm() {
  let valid = true;
  clearErrs();
  const n = document.getElementById('name').value.trim();
  const e = document.getElementById('email').value.trim();
  const s = document.getElementById('subject').value.trim();
  const m = document.getElementById('message').value.trim();

  if (!n) { showErr('name', 'Name is required.'); valid = false; }
  if (!e) { showErr('email', 'Email is required.'); valid = false; }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) { showErr('email', 'Enter a valid email.'); valid = false; }
  if (!s) { showErr('subject', 'Subject is required.'); valid = false; }
  if (!m) { showErr('message', 'Message is required.'); valid = false; }
  else if (m.length < 10) { showErr('message', 'At least 10 characters.'); valid = false; }
  return valid;
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  if (!validateForm()) return;

  const sb = document.getElementById('submitBtn');
  const fa = document.getElementById('formAlert');
  sb.querySelector('.btn-text').style.display   = 'none';
  sb.querySelector('.btn-loading').style.display = 'flex';
  sb.disabled = true;
  fa.className = 'form-alert';
  fa.style.display = 'none';

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name:    document.getElementById('name').value.trim(),
        email:   document.getElementById('email').value.trim(),
        subject: document.getElementById('subject').value.trim(),
        message: document.getElementById('message').value.trim()
      })
    });
    const d = await res.json();
    if (d.success) {
      fa.textContent = '✓ ' + d.message;
      fa.className   = 'form-alert success';
      form.reset();
    } else {
      fa.textContent = '✗ ' + (d.error || 'Something went wrong.');
      fa.className   = 'form-alert error';
    }
  } catch {
    fa.textContent = '✗ Network error. Please try again.';
    fa.className   = 'form-alert error';
  } finally {
    sb.querySelector('.btn-text').style.display   = 'flex';
    sb.querySelector('.btn-loading').style.display = 'none';
    sb.disabled = false;
  }
});

/* ===== BACK TO TOP ===== */
document.getElementById('backToTop').addEventListener('click', () =>
  window.scrollTo({ top: 0, behavior: 'smooth' })
);

/* ===== DOWNLOAD RESUME ===== */
document.getElementById('downloadResume').addEventListener('click', e => {
  e.preventDefault();
  alert('Place your resume.pdf in the public folder and update this link!');
});

/* ===== SMOOTH SCROLL ===== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

/* ===== INIT ===== */
updateNav();
