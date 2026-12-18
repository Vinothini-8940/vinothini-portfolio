// ============================
// VINOTHINI PORTFOLIO - JS
// ============================

// PARTICLES
function createParticles() {
  const container = document.getElementById('particles');
  const colors = ['#a855f7','#06b6d4','#f472b6','#34d399','#fb923c'];
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 2;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random()*100}%;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      animation-duration:${Math.random()*20+10}s;
      animation-delay:${Math.random()*10}s;
    `;
    container.appendChild(p);
  }
}

// NAVBAR SCROLL
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  document.getElementById('backToTop').classList.toggle('visible', window.scrollY > 400);
  updateNavActive();
});

// BACK TO TOP
document.getElementById('backToTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// HAMBURGER MENU
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  const isExpanded = navLinks.classList.toggle('open');
  hamburger.classList.toggle('active', isExpanded);
  hamburger.setAttribute('aria-expanded', String(isExpanded));
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
  });
});

// ACTIVE NAV LINK
function updateNavActive() {
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 100;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const height = sec.offsetHeight;
    const id = sec.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) {
      link.classList.toggle('active', scrollPos >= top && scrollPos < top + height);
    }
  });
}

// TYPING ANIMATION
const roles = [
  'Full Stack Developer',
  'Frontend Developer',
  'Backend Developer',
  'Python Programmer',
  'UI/UX Enthusiast',
  'Problem Solver'
];
let roleIdx = 0, charIdx = 0, isDeleting = false;
const dynamicText = document.getElementById('dynamicText');
function typeWriter() {
  const current = roles[roleIdx];
  if (isDeleting) {
    dynamicText.textContent = current.substring(0, charIdx - 1);
    charIdx--;
  } else {
    dynamicText.textContent = current.substring(0, charIdx + 1);
    charIdx++;
  }
  if (!isDeleting && charIdx === current.length) {
    isDeleting = true;
    setTimeout(typeWriter, 1800);
    return;
  }
  if (isDeleting && charIdx === 0) {
    isDeleting = false;
    roleIdx = (roleIdx + 1) % roles.length;
  }
  setTimeout(typeWriter, isDeleting ? 60 : 90);
}
setTimeout(typeWriter, 1000);

// SKILLS TAB SWITCHING
const tabs = document.querySelectorAll('.skill-tab');
const contents = document.querySelectorAll('.skills-tab-content');
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    contents.forEach(c => c.classList.remove('active'));
    tab.classList.add('active');
    const targetId = 'tab' + tab.dataset.tab.charAt(0).toUpperCase() + tab.dataset.tab.slice(1) + 'Content';
    const target = document.getElementById(targetId);
    if (target) {
      target.classList.add('active');
      animateSkillBars(target);
    }
  });
});

// SKILL BAR ANIMATION
function animateSkillBars(container) {
  container.querySelectorAll('.skill-bar').forEach((bar, i) => {
    bar.classList.remove('animated');
    setTimeout(() => bar.classList.add('animated'), i * 80);
  });
}

// INTERSECTION OBSERVER - REVEAL ON SCROLL + SKILL BARS
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const activeContent = document.querySelector('.skills-tab-content.active');
      if (activeContent) animateSkillBars(activeContent);
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

// SCROLL ANIMATIONS FOR ALL CARDS
document.querySelectorAll(
  '.project-card, .skill-card, .cert-card, .timeline-card, .stat-card, .info-item, .contact-item'
).forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

const skillsSection = document.getElementById('skills');
if (skillsSection) skillObserver.observe(skillsSection);

// CONTACT FORM
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('formSubmitBtn');
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
  btn.disabled = true;
  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    btn.disabled = false;
    document.getElementById('formSuccess').classList.add('show');
    document.getElementById('contactForm').reset();
    setTimeout(() => document.getElementById('formSuccess').classList.remove('show'), 4000);
  }, 1800);
}

// SMOOTH SCROLL FOR NAV LINKS
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const href = this.getAttribute('href');
    if (href && href !== '#') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// INIT
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) createParticles();
