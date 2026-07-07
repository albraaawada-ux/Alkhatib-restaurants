// ============================
// NAVBAR SCROLL EFFECT
// ============================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ============================
// HAMBURGER MENU
// ============================
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close mobile menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ============================
// MENU TABS FILTER
// ============================
const tabs      = document.querySelectorAll('.tab');
const menuCards = document.querySelectorAll('.menu-card');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // Active state
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const cat = tab.dataset.cat;

    menuCards.forEach(card => {
      if (cat === 'all' || card.dataset.cat === cat) {
        card.classList.remove('hidden');
        card.style.opacity = '1';
        card.style.animation = 'none';
        // Force reflow to restart animation
        void card.offsetWidth;
        card.style.animation = 'fadeUp .4s ease both';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ============================
// ADD BUTTON FEEDBACK
// ============================
document.querySelectorAll('.add-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.innerHTML = '<i class="fa-solid fa-check"></i>';
    btn.style.background = '#16a34a';
    setTimeout(() => {
      btn.innerHTML = '<i class="fa-solid fa-plus"></i>';
      btn.style.background = '';
    }, 1200);
  });
});

// ============================
// ORDER BUTTON → PHONE
// ============================
document.querySelector('.order-btn').addEventListener('click', () => {
  window.location.href = 'tel:400021';
});

// ============================
// BACK TO TOP
// ============================
const backTop = document.getElementById('backTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backTop.classList.add('visible');
  } else {
    backTop.classList.remove('visible');
  }
});

backTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============================
// SCROLL-REVEAL (Intersection Observer)
// ============================
const revealEls = document.querySelectorAll(
  '.c-item, .gal-item, .about-grid, .feat, .badge'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.animation = 'fadeUp .6s ease both';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => {
  el.style.opacity = '0';
  observer.observe(el);
});

// ============================
// ACTIVE NAV LINK ON SCROLL
// ============================
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) {
      current = sec.getAttribute('id');
    }
  });
  navAnchors.forEach(a => {
    a.style.background = '';
    a.style.color = '';
    if (a.getAttribute('href') === `#${current}`) {
      a.style.background = 'rgba(255,255,255,.15)';
      a.style.color = '#fff';
    }
  });
});

// ============================
// GALLERY LIGHTBOX (simple)
// ============================
const galItems = document.querySelectorAll('.gal-item');

// Create overlay
const lightbox = document.createElement('div');
lightbox.id = 'lightbox';
lightbox.style.cssText = `
  display:none; position:fixed; inset:0; z-index:9999;
  background:rgba(0,0,0,.92); align-items:center;
  justify-content:center; cursor:pointer;
`;
lightbox.innerHTML = `
  <button id="lbClose" style="
    position:absolute;top:20px;left:20px;
    background:rgba(255,255,255,.15);border:none;color:#fff;
    width:44px;height:44px;border-radius:50%;font-size:1.3rem;
    cursor:pointer;display:grid;place-items:center;
  ">✕</button>
  <img id="lbImg" style="max-width:90vw;max-height:88vh;border-radius:12px;object-fit:contain;" />
`;
document.body.appendChild(lightbox);

galItems.forEach(item => {
  item.style.cursor = 'pointer';
  item.addEventListener('click', () => {
    const src = item.querySelector('img').src;
    document.getElementById('lbImg').src = src;
    lightbox.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  });
});

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox || e.target.id === 'lbClose') {
    lightbox.style.display = 'none';
    document.body.style.overflow = '';
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    lightbox.style.display = 'none';
    document.body.style.overflow = '';
  }
});
