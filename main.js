// Mobile nav, scroll reveal, progress bar, back-to-top, theme toggle, magnetic buttons,
// page transitions, FAQ, mailto contact form. No tracking, no backend.
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var nav = document.querySelector('.nav');
  var burger = document.querySelector('.burger');
  if (burger) burger.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    a.addEventListener('click', function () { nav.classList.remove('open'); });
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav) nav.classList.remove('open'); });

  // theme
  var tb = document.querySelector('.theme-btn');
  if (tb) tb.addEventListener('click', function () {
    var root = document.documentElement;
    var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  // reveal
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else { els.forEach(function (el) { el.classList.add('in'); }); }

  // progress + back to top
  var bar = document.querySelector('.progress span');
  var top = document.querySelector('.to-top');
  var ticking = false;
  function onScroll() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var p = h > 0 ? window.scrollY / h : 0;
    if (bar) bar.style.transform = 'scaleX(' + p + ')';
    if (top) top.classList.toggle('show', window.scrollY > 700);
    ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  // magnetic buttons (pointer devices only)
  if (!reduce && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.btn').forEach(function (b) {
      b.addEventListener('mousemove', function (e) {
        var r = b.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width / 2) * 0.18, y = (e.clientY - r.top - r.height / 2) * 0.28;
        b.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      });
      b.addEventListener('mouseleave', function () { b.style.transform = ''; });
    });
  }

  // page transitions for internal links
  if (!reduce) document.querySelectorAll('a[href$=".html"]').forEach(function (a) {
    if (a.target === '_blank') return;
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      var url = a.getAttribute('href');
      document.body.classList.add('leaving');
      setTimeout(function () { window.location.href = url; }, 200);
    });
  });
  window.addEventListener('pageshow', function () { document.body.classList.remove('leaving'); });

  // FAQ: one open at a time
  var dets = document.querySelectorAll('.faq details');
  dets.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) dets.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

  var yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();

  var form = document.getElementById('contact-form');
  if (form) form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var f = new FormData(form);
    var subject = 'Project enquiry — ' + (f.get('type') || 'General') + ' — from ' + (f.get('name') || '');
    var body = 'Hi Zohaib,\n\n' + (f.get('message') || '') + '\n\nName: ' + (f.get('name') || '') + '\nEmail: ' + (f.get('email') || '');
    window.location.href = 'mailto:' + form.dataset.to + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });
})();
