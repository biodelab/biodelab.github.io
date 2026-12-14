// ==========================================================================
// BioDE Lab — shared site behavior
// ==========================================================================

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Sticky header ---------- */
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');

  function onScroll() {
    if (!header) return;
    if (document.body.classList.contains('nav-open')) {
      header.classList.add('is-scrolled');
      return;
    }
    if (window.scrollY > 40) header.classList.add('is-scrolled');
    else header.classList.remove('is-scrolled');
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile nav toggle ---------- */
  var navLockY = 0;

  function navIsOpen() {
    return document.body.classList.contains('nav-open');
  }

  function openNav() {
    if (!toggle || navIsOpen()) return;
    navLockY = window.pageYOffset || document.documentElement.scrollTop || 0;
    document.body.style.top = '-' + navLockY + 'px';
    document.body.classList.add('nav-open');
    toggle.setAttribute('aria-expanded', 'true');
    onScroll();               /* keep the header solid + compact while open */
  }

  function closeNav() {
    if (!navIsOpen()) return;
    document.body.classList.remove('nav-open');
    document.body.style.top = '';
    /* restore instantly — the page uses smooth scrolling, which would animate this */
    var root = document.documentElement;
    var prevBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, navLockY);
    root.style.scrollBehavior = prevBehavior;
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    onScroll();
  }

  if (toggle) {
    toggle.setAttribute('aria-expanded', 'false');

    toggle.addEventListener('click', function () {
      if (navIsOpen()) closeNav();
      else openNav();
    });

    document.querySelectorAll('.main-nav a').forEach(function (link) {
      link.addEventListener('click', function () {
        closeNav();
      });
    });

    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Escape' || e.key === 'Esc') && navIsOpen()) closeNav();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 720 && navIsOpen()) closeNav();
    });
  }

  /* ---------- Hero slider (Slider-Revolution-style) ---------- */
  var heroEl = document.querySelector('.hero .swiper');
  if (heroEl && window.Swiper) {
    new Swiper(heroEl, {
      loop: true,
      effect: 'fade',
      fadeEffect: { crossFade: true },
      speed: 1200,
      parallax: true,
      autoplay: { delay: 6200, disableOnInteraction: false },
      pagination: { el: '.hero .swiper-pagination', clickable: true },
      navigation: { nextEl: '.hero .swiper-button-next', prevEl: '.hero .swiper-button-prev' },
      keyboard: { enabled: true },
      a11y: { enabled: true }
    });
  }

  /* ---------- Publications filter (publications.html only) ---------- */
  var filterButtons = document.querySelectorAll('.pub-filters button');
  var pubItems = document.querySelectorAll('.pub-item, .year-feature');
  if (filterButtons.length && pubItems.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterButtons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var filter = btn.dataset.filter;
        pubItems.forEach(function (item) {
          var show = filter === 'all' || item.dataset.type === filter;
          item.classList.toggle('is-hidden', !show);
        });
      });
    });
  }

  /* ---------- Contact form (mailto: — no third-party service, no keys) ---------- */
  var form = document.getElementById('mailto-form');
  if (form) {
    var note = form.querySelector('.form-status');
    var labEmail = 'vdaskalakis@upatras.gr';

    function setStatus(text, type) {
      if (!note) return;
      note.textContent = text;
      note.classList.remove('is-error', 'is-success');
      if (type) note.classList.add('is-' + type);
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var nameEl = document.getElementById('name');
      var emailEl = document.getElementById('email');
      var subjectEl = document.getElementById('subject');
      var messageEl = document.getElementById('message');

      var name = (nameEl && nameEl.value || '').trim();
      var email = (emailEl && emailEl.value || '').trim();
      var subject = (subjectEl && subjectEl.value || '').trim();
      var message = (messageEl && messageEl.value || '').trim();

      if (!name || !email || !message) {
        setStatus('Please fill in your name, email and message.', 'error');
        return;
      }
      if (!subject) subject = 'Website enquiry from ' + name;

      var body = 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message;

      window.location.href = 'mailto:' + labEmail +
        '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(body);

      setStatus('Your email app should open with the message ready to send. If nothing happened, write to ' + labEmail + '.', 'success');
    });
  }

});
