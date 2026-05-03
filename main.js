// ── NAVBAR SCROLL EFFECT ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(5,11,24,0.97)';
    navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.4)';
  } else {
    navbar.style.background = 'rgba(5,11,24,0.85)';
    navbar.style.boxShadow = 'none';
  }
});

// ── MOBILE MENU ──
function toggleMenu() {
  const menu = document.getElementById('mobile-menu');
  menu.style.display = menu.style.display === 'none' ? 'block' : 'none';
}
function closeMenu() {
  document.getElementById('mobile-menu').style.display = 'none';
}

// ── SKILL BAR ANIMATION (IntersectionObserver) ──
const fills = document.querySelectorAll('.skill-fill');
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const w = el.getAttribute('data-w');
      setTimeout(() => { el.style.transform = `scaleX(${w / 100})`; }, 150);
      skillObserver.unobserve(el);
    }
  });
}, { threshold: 0.3 });
fills.forEach(f => skillObserver.observe(f));

// ── FADE-UP ANIMATION ON SCROLL ──
const fadeEls = document.querySelectorAll('.project-card, .skill-cat, .contact-item, .about-card');
const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.animationDelay = `${i * 0.08}s`;
      entry.target.classList.add('fade-up');
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
fadeEls.forEach(el => fadeObserver.observe(el));

// ── AVATAR FALLBACK ──
const avatarImg = document.getElementById('avatar-img');
if (avatarImg) {
  avatarImg.onerror = () => {
    avatarImg.style.display = 'none';
    const parent = avatarImg.parentElement;
    const fallback = document.createElement('div');
    fallback.style.cssText = 'width:100%;height:100%;border-radius:50%;background:linear-gradient(135deg,#0f1e38,#1a3055);display:flex;align-items:center;justify-content:center;font-size:5rem;';
    fallback.textContent = '👨‍💻';
    parent.insertBefore(fallback, avatarImg);
  };
}

// ── CONTACT FORM ──
function submitForm(e) {
  e.preventDefault();
  const btn = document.getElementById('submit-btn');
  const status = document.getElementById('form-status');
  btn.disabled = true;
  btn.textContent = 'Sending...';
  status.style.color = '#64748b';
  status.textContent = 'Please wait...';

  setTimeout(() => {
    btn.disabled = false;
    btn.textContent = 'Send Message ✉️';
    status.style.color = '#10b981';
    status.textContent = '✅ Message sent! I\'ll get back to you soon.';
    document.getElementById('contact-form').reset();
    setTimeout(() => { status.textContent = ''; }, 4000);
  }, 1500);
}

// ── SMOOTH SCROLL FOR ANCHOR LINKS ──
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── TYPING EFFECT ON HERO SUBTITLE (optional enhancement) ──
const roles = ['Full Stack Developer', 'AI/ML Engineer', 'Cloud Architect', 'React Specialist'];
let ri = 0, ci = 0, deleting = false;
const roleEl = document.createElement('span');
roleEl.id = 'typed-role';
roleEl.style.cssText = 'color:#00c8ff;font-weight:700;border-right:2px solid #00c8ff;padding-right:2px;';
const heroTitle = document.querySelector('.hero-title');
if (heroTitle) {
  heroTitle.innerHTML = `Hi, I'm <span class="grad">Raghav</span><br><span id="typed-role-wrap"></span>`;
  document.getElementById('typed-role-wrap').appendChild(roleEl);
  function typeRole() {
    const current = roles[ri];
    if (!deleting) {
      roleEl.textContent = current.substring(0, ci + 1);
      ci++;
      if (ci === current.length) { deleting = true; setTimeout(typeRole, 1800); return; }
    } else {
      roleEl.textContent = current.substring(0, ci - 1);
      ci--;
      if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
    }
    setTimeout(typeRole, deleting ? 50 : 90);
  }
  typeRole();
}

// ── PARTICLE BACKGROUND (lightweight) ──
(function createParticles() {
  const hero = document.getElementById('hero');
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    const size = Math.random() * 3 + 1;
    p.style.cssText = `
      position:absolute;
      width:${size}px;height:${size}px;border-radius:50%;
      background:rgba(0,200,255,${Math.random() * 0.4 + 0.05});
      left:${Math.random() * 100}%;top:${Math.random() * 100}%;
      animation:float ${Math.random() * 6 + 4}s ease-in-out infinite;
      animation-delay:${Math.random() * 4}s;
      pointer-events:none;z-index:0;
    `;
    hero.appendChild(p);
  }
})();
