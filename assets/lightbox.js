(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll('.g-item'));
  if (!items.length) return;
  var svg = function (d) { return '<svg viewBox="0 0 24 24"><path d="' + d + '"/></svg>'; };
  var lb = document.createElement('div');
  lb.className = 'lb';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.innerHTML =
    '<button class="close" aria-label="Zavřít">' + svg('M4 4l16 16M20 4L4 20') + '</button>' +
    '<button class="prev" aria-label="Předchozí">' + svg('M15 4l-8 8 8 8') + '</button>' +
    '<figure><img alt=""><figcaption></figcaption></figure>' +
    '<button class="next-btn" aria-label="Další">' + svg('M9 4l8 8-8 8') + '</button>';
  document.body.appendChild(lb);
  var img = lb.querySelector('img'), cap = lb.querySelector('figcaption'), cur = 0;

  function show(i) {
    cur = (i + items.length) % items.length;
    var a = items[cur];
    img.src = a.getAttribute('href');
    img.alt = a.dataset.title || '';
    cap.textContent = a.dataset.title || '';
  }
  function open(i) { show(i); lb.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function close() { lb.classList.remove('open'); document.body.style.overflow = ''; }

  items.forEach(function (a, i) {
    a.addEventListener('click', function (e) { e.preventDefault(); open(i); });
  });
  lb.querySelector('.close').onclick = close;
  lb.querySelector('.prev').onclick = function () { show(cur - 1); };
  lb.querySelector('.next-btn').onclick = function () { show(cur + 1); };
  lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
  var x0 = null;
  lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
    x0 = null;
  });
})();
