(function () {
  'use strict';

  var drawer = document.querySelector('[data-drawer]');
  var openBtn = document.querySelector('[data-open]');
  var closeBtn = drawer ? drawer.querySelector('[data-close]') : null;
  var lastFocus = null;

  function openDrawer() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var f = drawer.querySelector('a, button');
    if (f) f.focus();
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  if (openBtn) openBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (drawer) {
    drawer.addEventListener('click', function (e) { if (e.target === drawer) closeDrawer(); });
    document.addEventListener('keydown', function (e) {
      if (!drawer.classList.contains('is-open')) return;
      if (e.key === 'Escape') { closeDrawer(); return; }
      if (e.key !== 'Tab') return;
      var f = drawer.querySelectorAll('a[href], button:not([disabled])');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  var rv = document.querySelectorAll('.bd-rv');
  if ('IntersectionObserver' in window && rv.length) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('is-in'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rv.forEach(function (el) { io.observe(el); });
  } else {
    rv.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* чек-лист готовности участка */
  var chk = document.querySelector('[data-check]');
  if (chk) {
    var boxes = chk.querySelectorAll('input[type=checkbox]');
    var num = chk.querySelector('[data-done]');
    var bar = chk.querySelector('[data-bar]');
    var msg = chk.querySelector('[data-msg]');
    function upd() {
      var total = boxes.length, done = 0;
      boxes.forEach(function (b) { if (b.checked) done++; });
      if (num) num.textContent = done;
      if (bar) bar.style.width = Math.round(done / total * 100) + '%';
      if (msg) {
        if (done === total) msg.textContent = 'Всё готово — можно договариваться о выезде бригады.';
        else if (done >= total - 2) msg.textContent = 'Почти всё есть. Оставшиеся пункты уточним по телефону.';
        else msg.textContent = 'Отметьте, что уже есть на участке. По остальному подскажем по телефону.';
      }
    }
    boxes.forEach(function (b) { b.addEventListener('change', upd); });
    upd();
  }
})();
