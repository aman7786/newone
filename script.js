/* ============================
   MEDURA — Main JavaScript
   ============================ */

// ─── Loader ───────────────────────────────────────────
const loader = document.getElementById('loader');
const loaderFill = document.getElementById('loaderFill');
let progress = 0;
const loadInterval = setInterval(() => {
  progress += Math.random() * 18;
  if (progress >= 100) {
    progress = 100;
    clearInterval(loadInterval);
    setTimeout(() => {
      loader.classList.add('done');
      document.body.style.overflow = 'auto';
      triggerReveal();
    }, 300);
  }
  loaderFill.style.width = progress + '%';
}, 80);

document.body.style.overflow = 'hidden';

// ─── Custom Cursor ────────────────────────────────────
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, .cat-card, .product-card, .testi-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('hover');
    cursorFollower.classList.add('hover');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('hover');
    cursorFollower.classList.remove('hover');
  });
});

// ─── Navbar Scroll ────────────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// ─── Hamburger Menu ───────────────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// ─── Scroll Reveal ────────────────────────────────────
function triggerReveal() {
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-right, .reveal-left, .reveal-scale');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });
  revealEls.forEach(el => observer.observe(el));
}

// ─── Counter Animation ────────────────────────────────
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.getAttribute('data-target'));
    let current = 0;
    const increment = target / 60;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current).toLocaleString('en-IN');
    }, 25);
  });
}

// Trigger counter when hero stats become visible
const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
  const statsObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounters();
        statsObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  statsObserver.observe(heroStats);
}

// ─── Products Data ────────────────────────────────────
const products = [
  { id: 1, emoji: '💊', brand: 'Sun Pharma', name: 'Vitamin C 1000mg — Effervescent Tablets', price: 299, oldPrice: 399, tag: 'sale', category: 'vitamins' },
  { id: 2, emoji: '🌿', brand: 'Himalaya', name: 'Ashwagandha Stress Relief Capsules', price: 249, oldPrice: null, tag: 'top', category: 'herbal' },
  { id: 3, emoji: '🧴', brand: 'Cetaphil', name: 'Gentle Skin Cleanser — Sensitive Skin', price: 399, oldPrice: 450, tag: 'new', category: 'skincare' },
  { id: 4, emoji: '💉', brand: 'Abbott', name: 'Vitamin B12 + Iron Supplement Tablets', price: 189, oldPrice: null, tag: 'top', category: 'vitamins' },
  { id: 5, emoji: '🍃', brand: 'Patanjali', name: 'Giloy Ghanvati Immunity Booster', price: 79, oldPrice: null, tag: 'new', category: 'herbal' },
  { id: 6, emoji: '🧪', brand: 'Dr. Reddy\'s', name: 'Cetrizine Antiallergic Tablets 10mg', price: 35, oldPrice: null, tag: null, category: 'otc' },
  { id: 7, emoji: '🫀', brand: 'Cipla', name: 'Omega-3 Fish Oil 1000mg Softgels', price: 499, oldPrice: 599, tag: 'sale', category: 'vitamins' },
  { id: 8, emoji: '🌸', brand: 'Biotique', name: 'Bio Papaya Revitalizing Tan Removal Scrub', price: 179, oldPrice: 220, tag: 'sale', category: 'skincare' },
];

let activeTab = 'all';
let cart = [];

function renderProducts(filter = 'all') {
  const grid = document.getElementById('productsGrid');
  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
  grid.innerHTML = filtered.map((p, i) => `
    <div class="product-card reveal-up" style="--delay:${i * 0.07}s" data-id="${p.id}">
      <div class="product-img" style="background:${getBg(p.category)}">
        ${p.tag ? `<div class="product-tag tag-${p.tag}">${p.tag === 'sale' ? 'Sale' : p.tag === 'new' ? 'New' : 'Top Seller'}</div>` : ''}
        <div class="product-wishlist">♥</div>
        <span style="font-size:3.5rem">${p.emoji}</span>
      </div>
      <div class="product-info">
        <p class="product-brand">${p.brand}</p>
        <p class="product-name">${p.name}</p>
        <div class="product-price">
          <span class="price-current">₹${p.price}</span>
          ${p.oldPrice ? `<span class="price-old">₹${p.oldPrice}</span>` : ''}
        </div>
        <button class="product-add" onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    </div>
  `).join('');

  // Re-run reveal on new cards
  grid.querySelectorAll('.reveal-up').forEach(el => {
    setTimeout(() => el.classList.add('visible'), 50);
  });

  // Re-bind cursor hover
  grid.querySelectorAll('.product-card').forEach(el => {
    el.addEventListener('mouseenter', () => { cursor.classList.add('hover'); cursorFollower.classList.add('hover'); });
    el.addEventListener('mouseleave', () => { cursor.classList.remove('hover'); cursorFollower.classList.remove('hover'); });
  });
}

function getBg(cat) {
  const map = {
    vitamins: 'var(--butter-light)',
    herbal: 'var(--mint-light)',
    otc: 'var(--sky-light)',
    skincare: 'var(--rose-light)',
  };
  return map[cat] || 'var(--lavender-light)';
}

// Tabs
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    activeTab = tab.dataset.tab;
    renderProducts(activeTab);
  });
});

renderProducts();

// ─── Cart ─────────────────────────────────────────────
const cartBtn = document.querySelector('.nav-cart');
const cartOverlay = document.getElementById('cartOverlay');
const cartSidebar = document.getElementById('cartSidebar');
const cartClose = document.getElementById('cartClose');
const cartBadge = document.querySelector('.cart-badge');
const cartItemsEl = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');

function openCart() {
  cartOverlay.classList.add('open');
  cartSidebar.classList.add('open');
}
function closeCart() {
  cartOverlay.classList.remove('open');
  cartSidebar.classList.remove('open');
}

cartBtn.addEventListener('click', openCart);
cartOverlay.addEventListener('click', closeCart);
cartClose.addEventListener('click', closeCart);

function addToCart(id) {
  const product = products.find(p => p.id === id);
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCart();
  showToast(`${product.emoji} ${product.name.split('—')[0].trim()} added to cart!`);
}

function updateCart() {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  cartBadge.textContent = count;
  cartTotalEl.textContent = `₹${total.toLocaleString('en-IN')}`;

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <svg viewBox="0 0 60 60" fill="none"><rect x="26" y="4" width="8" height="52" rx="4" fill="var(--mint-dark)" opacity=".2"/><rect x="4" y="26" width="52" height="8" rx="4" fill="var(--mint-dark)" opacity=".2"/></svg>
        <p>Your cart is empty</p>
      </div>`;
  } else {
    cartItemsEl.innerHTML = cart.map(item => `
      <div class="cart-product-item">
        <div class="cart-product-emoji">${item.emoji}</div>
        <div class="cart-product-info">
          <strong>${item.name.split('—')[0].trim()}</strong>
          <span>Qty: ${item.qty}</span>
        </div>
        <div class="cart-product-price">₹${(item.price * item.qty).toLocaleString('en-IN')}</div>
      </div>
    `).join('');
  }
}

// ─── Toast ─────────────────────────────────────────────
const toastEl = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
}

// ─── Contact Form ─────────────────────────────────────
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    showToast('✅ Message sent! We\'ll get back to you soon.');
    contactForm.reset();
  });
}

// ─── Smooth Parallax on Blobs ─────────────────────────
window.addEventListener('mousemove', e => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  document.querySelectorAll('.blob').forEach((blob, i) => {
    const factor = (i + 1) * 0.4;
    blob.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
  });
});

// ─── Category Card Tilt ───────────────────────────────
document.querySelectorAll('.cat-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-6px) rotateX(${-y * 8}deg) rotateY(${x * 8}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ─── Scroll-based nav reveal ─────────────────────────
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;
  if (currentScroll < 100) {
    nav.style.transform = 'translateY(0)';
  } else if (currentScroll > lastScroll + 5) {
    nav.style.transform = 'translateY(-100%)';
  } else if (currentScroll < lastScroll - 5) {
    nav.style.transform = 'translateY(0)';
  }
  lastScroll = currentScroll;
  nav.style.transition = 'transform .4s cubic-bezier(0.16,1,0.3,1), background .3s, box-shadow .3s';
});

// ─── Horizontal scroll for testimonials on mobile ─────
const testiTrack = document.querySelector('.testimonials-track');
if (testiTrack && window.innerWidth < 768) {
  testiTrack.style.overflowX = 'auto';
  testiTrack.style.display = 'flex';
  testiTrack.style.scrollSnapType = 'x mandatory';
  testiTrack.querySelectorAll('.testi-card').forEach(c => {
    c.style.minWidth = '85vw';
    c.style.scrollSnapAlign = 'start';
  });
}

// ─── Product card slight wave on page scroll ──────────
window.addEventListener('scroll', () => {
  const cards = document.querySelectorAll('.product-card');
  cards.forEach((card, i) => {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      const ratio = 1 - (rect.top / window.innerHeight);
      const wave = Math.sin(ratio * Math.PI + i * 0.3) * 2;
      card.style.setProperty('--wave', wave + 'px');
    }
  });
});

console.log('%cMEDURA 💊 Pharmacy Website Loaded', 'color:#3c9e7a;font-size:14px;font-weight:bold;');