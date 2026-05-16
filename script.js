/* =============================================
   CARIVON CAFFE — script.js FULL VERSION
   ============================================= */

document.addEventListener('DOMContentLoaded', function () {
  initHeroEffects();
  initNavbar();
  initScrollReveal();
  initGallerySlider();
  initVideoFallback();
  initActiveNavLink();
  initContactForm();
  initTestiDots();
  initStatsCounter();
});


/* ════════════════════════════════════
   1. HERO — Bintang & Partikel
   ════════════════════════════════════ */
function initHeroEffects() {
  var starsEl = document.getElementById('heroStars');
  if (starsEl) {
    for (var i = 0; i < 55; i++) {
      var s = document.createElement('div');
      s.className = 'hero-star';
      var size = (Math.random() * 2.5 + 0.7).toFixed(1);
      s.style.cssText =
        'width:' + size + 'px;height:' + size + 'px;' +
        'left:' + (Math.random() * 100).toFixed(1) + '%;' +
        'top:'  + (Math.random() * 100).toFixed(1) + '%;' +
        '--d:' + (Math.random() * 3 + 2).toFixed(1) + 's;' +
        'animation-delay:' + (Math.random() * 6).toFixed(1) + 's;';
      starsEl.appendChild(s);
    }
  }

  var pcEl = document.getElementById('heroParticles');
  if (pcEl) {
    var colors = ['#c8a030','#e8c870','#88c840','#c8f060','rgba(255,255,255,.55)','#ee4d2d'];
    var count  = window.innerWidth < 600 ? 14 : 24;
    for (var j = 0; j < count; j++) {
      var p = document.createElement('div');
      p.className = 'hero-particle';
      var pSize = (Math.random() * 5 + 1.8).toFixed(1);
      var col   = colors[Math.floor(Math.random() * colors.length)];
      var op    = (Math.random() * 0.22 + 0.06).toFixed(2);
      p.style.cssText =
        'width:' + pSize + 'px;height:' + pSize + 'px;background:' + col + ';' +
        'left:'   + (Math.random() * 90 + 5).toFixed(1) + '%;' +
        'bottom:' + (Math.random() * 55 + 8).toFixed(1) + '%;' +
        '--dur:' + (Math.random() * 5 + 3).toFixed(1) + 's;' +
        '--delay:' + (Math.random() * 4).toFixed(1) + 's;' +
        '--op:' + op + ';';
      pcEl.appendChild(p);
    }
  }
}

/* ════════════════════════════════════
   2. NAVBAR
   ════════════════════════════════════ */
function initNavbar() {
  var navbar     = document.getElementById('navbar');
  var menu       = document.getElementById('nav-menu');
  var hamburger  = document.getElementById('hamburgerBtn');

  if (!navbar || !menu || !hamburger) return;

  hamburger.addEventListener('click', function (e) {
    e.stopPropagation();
    var isOpen = menu.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      closeNavMenu();
    });
  });

  document.addEventListener('click', function (e) {
    if (menu.classList.contains('open') && !navbar.contains(e.target)) {
      closeNavMenu();
    }
  });

  window.addEventListener('scroll', function () {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });
}

function closeNavMenu() {
  var menu      = document.getElementById('nav-menu');
  var hamburger = document.getElementById('hamburgerBtn');
  if (!menu || !hamburger) return;
  menu.classList.remove('open');
  hamburger.classList.remove('active');
  hamburger.setAttribute('aria-expanded', 'false');
}

/* ════════════════════════════════════
   3. SCROLL REVEAL
   ════════════════════════════════════ */
function initScrollReveal() {
  var selectors = [
    '.menu-card', '.testimonial-card', '.news-card',
    '.about-content', '.service-content',
    '.contact-container', '.shopee-banner',
    '.footer-grid'
  ];

  var els = document.querySelectorAll(selectors.join(','));
  els.forEach(function (el) { el.classList.add('reveal'); });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var siblings = Array.from(entry.target.parentElement.children);
      var idx = siblings.indexOf(entry.target);
      setTimeout(function () {
        entry.target.classList.add('visible');
      }, idx * 90);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

  els.forEach(function (el) { io.observe(el); });
}

/* ════════════════════════════════════
   4. GALLERY SLIDER
   ════════════════════════════════════ */
var currentSlide = 0;
var slideTimer;

function initGallerySlider() {
  startAutoSlide();
}

function startAutoSlide() {
  clearInterval(slideTimer);
  slideTimer = setInterval(function () { nextSlide(); }, 4000);
}

function showSlide(index) {
  var slides = document.querySelectorAll('.slide');
  if (!slides.length) return;
  slides.forEach(function (s) { s.classList.remove('active'); });
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
}

function nextSlide() { showSlide(currentSlide + 1); startAutoSlide(); }
function prevSlide() { showSlide(currentSlide - 1); startAutoSlide(); }

/* ════════════════════════════════════
   5. VIDEO FALLBACK (iOS)
   ════════════════════════════════════ */
function initVideoFallback() {
  document.querySelectorAll('video').forEach(function (v) {
    v.setAttribute('playsinline', '');
    v.setAttribute('muted', '');
    v.muted = true;
    var pr = v.play();
    if (pr !== undefined) {
      pr.catch(function () { v.style.display = 'none'; });
    }
  });
}

/* ════════════════════════════════════
   6. ACTIVE NAV LINK
   ════════════════════════════════════ */
function initActiveNavLink() {
  var sections = document.querySelectorAll('section[id], header[id]');
  var navLinks = document.querySelectorAll('#nav-menu a.nav-link');
  if (!sections.length || !navLinks.length) return;

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      var id = entry.target.getAttribute('id');
      navLinks.forEach(function (link) {
        link.classList.toggle('active', link.getAttribute('href') === '#' + id);
      });
    });
  }, { rootMargin: '-35% 0px -55% 0px' });

  sections.forEach(function (s) { io.observe(s); });
}

/* ════════════════════════════════════
   7. MODAL MENU
   ════════════════════════════════════ */
function openModal(title, image, description, price) {
  var modal   = document.getElementById('menuModal');
  var imgEl   = document.getElementById('modalImage');
  var titleEl = document.getElementById('modalTitle');
  var descEl  = document.getElementById('modalDescription');
  var priceEl = document.getElementById('modalPrice');

  if (!modal) return;
  if (imgEl)   { imgEl.src = image || ''; imgEl.style.display = image ? 'block' : 'none'; }
  if (titleEl) titleEl.textContent = title || '';
  if (descEl)  descEl.textContent  = description || '';
  if (priceEl) priceEl.textContent = price ? 'Rp ' + Number(price).toLocaleString('id-ID') : '';

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  var modal = document.getElementById('menuModal');
  if (modal) modal.classList.remove('active');
  document.body.style.overflow = '';
}

/* ════════════════════════════════════
   8. MODAL LAYANAN
   ════════════════════════════════════ */
function openServicesModal() {
  var modal = document.getElementById('servicesModal');
  if (modal) { modal.classList.add('active'); document.body.style.overflow = 'hidden'; }
}

function closeServicesModal() {
  var modal = document.getElementById('servicesModal');
  if (modal) modal.classList.remove('active');
  document.body.style.overflow = '';
}

document.addEventListener('click', function (e) {
  if (e.target.classList.contains('modal')) {
    closeModal();
    closeServicesModal();
  }
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    closeModal();
    closeServicesModal();
    closeNavMenu();
  }
});

/* ════════════════════════════════════
   9. CONTACT FORM
   ════════════════════════════════════ */
function initContactForm() {
  var form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors();
    var valid = true;

    var name = document.getElementById('name');
    if (name && !name.value.trim()) {
      showError('nameError', 'Nama tidak boleh kosong'); valid = false;
    }

    var email = document.getElementById('email');
    if (email) {
      if (!email.value.trim()) {
        showError('emailError', 'Email tidak boleh kosong'); valid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        showError('emailError', 'Format email tidak valid'); valid = false;
      }
    }

    var phone = document.getElementById('phone');
    if (phone && !phone.value.trim()) {
      showError('phoneError', 'Nomor telepon tidak boleh kosong'); valid = false;
    }

    var date = document.getElementById('date');
    if (date) {
      if (!date.value) {
        showError('dateError', 'Pilih tanggal reservasi'); valid = false;
      } else {
        var sel = new Date(date.value);
        var today = new Date(); today.setHours(0,0,0,0);
        if (sel < today) { showError('dateError', 'Tanggal tidak boleh di masa lalu'); valid = false; }
      }
    }

    var time = document.getElementById('time');
    if (time && !time.value) { showError('timeError', 'Pilih waktu reservasi'); valid = false; }

    var people = document.getElementById('people');
    if (people && !people.value) { showError('peopleError', 'Pilih jumlah orang'); valid = false; }

    if (valid) {
      var msg = document.getElementById('successMessage');
      if (msg) {
        msg.textContent = '✅ Reservasi berhasil! Kami akan menghubungi Anda segera.';
        setTimeout(function () { msg.textContent = ''; }, 5000);
      }
      form.reset();
    }
  });
}

function clearErrors() {
  document.querySelectorAll('.error-message').forEach(function (el) { el.textContent = ''; });
}
/* ════════════════════════════════════
   9b. STATS COUNTER ANIMATION
   ════════════════════════════════════ */
function initStatsCounter() {
  var stats = document.querySelectorAll('.stat-number[data-target]');
  if (!stats.length) return;

  var animated = false;
  var io = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (!entry.isIntersecting || animated) return;
      animated = true;
      stats.forEach(function(el) {
        var target = parseInt(el.getAttribute('data-target'));
        var isDecimal = el.getAttribute('data-decimal') === 'true';
        var start = 0;
        var duration = 1800;
        var startTime = null;

        function step(timestamp) {
          if (!startTime) startTime = timestamp;
          var progress = Math.min((timestamp - startTime) / duration, 1);
          var eased = 1 - Math.pow(1 - progress, 3);
          var current = Math.floor(eased * target);
          if (isDecimal) {
            el.textContent = (current / 10).toFixed(1);
          } else {
            el.textContent = current.toLocaleString('id-ID');
          }
          if (progress < 1) requestAnimationFrame(step);
          else {
            el.textContent = isDecimal ? (target / 10).toFixed(1) : target.toLocaleString('id-ID');
          }
        }
        requestAnimationFrame(step);
      });
      io.disconnect();
    });
  }, { threshold: 0.5 });

  var statsEl = document.querySelector('.hero-stats');
  if (statsEl) io.observe(statsEl);
}

/* ════════════════════════════════════
   10. TESTIMONIALS SLIDER
   ════════════════════════════════════ */
function scrollTestimonials(dir) {
  var track = document.getElementById('testiTrack');
  if (!track) return;
  var cardWidth = track.querySelector('.testimonial-card').offsetWidth + 20;
  track.scrollBy({ left: dir * cardWidth * 2, behavior: 'smooth' });
  setTimeout(updateTestiDots, 350);
}

function initTestiDots() {
  var track = document.getElementById('testiTrack');
  var dotsEl = document.getElementById('testiDots');
  if (!track || !dotsEl) return;
  var cards = track.querySelectorAll('.testimonial-card');
  var groups = Math.ceil(cards.length / 3);
  for (var i = 0; i < groups; i++) {
    var dot = document.createElement('button');
    dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', 'Halaman ' + (i + 1));
    (function(idx) {
      dot.addEventListener('click', function() {
        var card = track.querySelector('.testimonial-card');
        var cardW = card.offsetWidth + 20;
        track.scrollTo({ left: idx * cardW * 3, behavior: 'smooth' });
        setTimeout(updateTestiDots, 350);
      });
    })(i);
    dotsEl.appendChild(dot);
  }
  track.addEventListener('scroll', updateTestiDots, { passive: true });
}

function updateTestiDots() {
  var track = document.getElementById('testiTrack');
  var dotsEl = document.getElementById('testiDots');
  if (!track || !dotsEl) return;
  var dots = dotsEl.querySelectorAll('.testi-dot');
  if (!dots.length) return;
  var card = track.querySelector('.testimonial-card');
  var cardW = card.offsetWidth + 20;
  var active = Math.round(track.scrollLeft / (cardW * 3));
  dots.forEach(function(d, i) { d.classList.toggle('active', i === active); });
}

/* ════════════════════════════════════
   11. NEWS SLIDER
   ════════════════════════════════════ */
function scrollNews(dir) {
  var track = document.getElementById('newsTrack');
  if (!track) return;
  var cardWidth = track.querySelector('.news-card').offsetWidth + 20;
  track.scrollBy({ left: dir * cardWidth, behavior: 'smooth' });
}

