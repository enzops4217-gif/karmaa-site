/* L'app à essayer dans la page d'accueil : les boutons posés sur l'image changent de page.
   Sans JavaScript, l'image de l'accueil reste affichée et les boutons sont cachés. */
(function () {
  'use strict';
  var box = document.getElementById('demo');
  if (!box) return;
  var img = box.querySelector('.shot');
  var source = box.querySelector('source');
  var page = box.querySelector('.win-page');
  var tabs = box.querySelector('.demo-tabs');
  var names = JSON.parse(box.dataset.names);
  var parent = JSON.parse(box.dataset.parent);
  var small = matchMedia('(max-width:760px)');
  var buttons = Array.prototype.slice.call(box.querySelectorAll('[data-go]'));
  var ready = {};
  var wanted = 'accueil-2';

  var say = document.createElement('p');
  say.className = 'sr';
  say.setAttribute('role', 'status');
  box.appendChild(say);

  function url(name, phone) { return box.dataset.app + (phone ? 'm/' : '') + name + '.webp' + box.dataset.v; }
  function load(name) {
    var u = url(name, small.matches);
    if (!ready[u]) {
      var im = new Image();
      im.src = u;
      ready[u] = im.decode().then(function () { return u; });
      ready[u].catch(function () { delete ready[u]; }); // un essai raté pourra être refait
    }
    return ready[u];
  }

  function show(name) {
    wanted = name;
    var lit = parent[name] || name;
    buttons.forEach(function (b) {
      if (b.classList.contains('zone')) b.hidden = b.dataset.on.split(' ').indexOf(name) < 0;
      else b.setAttribute('aria-pressed', String(b.dataset.go === lit));
    });
    load(name).then(function (u) {
      if (wanted !== name) return;
      // La nouvelle page apparaît par-dessus l'ancienne, puis prend sa place
      var over = document.createElement('img');
      over.className = 'next';
      over.alt = '';
      over.src = u;
      page.insertBefore(over, page.querySelector('.win-hot'));
      over.decode().catch(function () {}).then(function () {
        if (source) source.srcset = url(name, true);
        img.src = url(name, false);
        img.alt = names[name];
        say.textContent = names[name];
        setTimeout(function () { over.remove(); }, 260);
      });
    }).catch(function () {});
  }

  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-go]');
    if (!b) return;
    var hadFocus = b.classList.contains('zone') && document.activeElement === b;
    show(b.dataset.go);
    // La zone cliquée a pu disparaître : le clavier repart de l'entrée allumée du menu
    if (hadFocus && b.hidden) {
      var on = box.querySelector('.win-hot [aria-pressed="true"]');
      if (on) on.focus({ preventScroll: true });
    }
    if (tabs.contains(b)) tabs.scrollTo({ left: b.offsetLeft - (tabs.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' });
  });
  // Charger l'image dès le survol : au clic, la page est déjà là
  box.addEventListener('pointerover', function (e) {
    var b = e.target.closest('[data-go]');
    if (b && e.pointerType === 'mouse') load(b.dataset.go).catch(function () {});
  });

  box.querySelectorAll('.demo-hint, .demo-tabs, .win-hot').forEach(function (el) { el.hidden = false; });
})();
