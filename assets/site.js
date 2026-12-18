(() => {
  'use strict';

  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#main-nav');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const motionAvailable = typeof window.Motion?.animate === 'function';

  menuButton?.addEventListener('click', () => {
    const open = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  });
  navigation?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  }));

  const titles = { overview: 'La journée d’Aya', history: 'Les trajets d’Aya', zones: 'Les zones de confiance', apps: 'Le temps d’écran', messages: 'Les messages d’Aya', calls: 'Les appels d’Aya', photos: 'Les photos d’Aya', gps: 'Les emplacements d’Aya', whatsapp: 'WhatsApp d’Aya', instagram: 'Instagram d’Aya', youtube: 'YouTube d’Aya', tiktok: 'TikTok d’Aya', chrome: 'Le navigateur d’Aya' };
  const panelSubtitle = { messages: '15 messages · Aujourd’hui', calls: '20 appels · 7 derniers jours', photos: '8 photos · nouvelles', gps: '30 positions · Aujourd’hui', whatsapp: 'Groupe « Les Papillons CM2 »', instagram: '12 publications vues', youtube: '25 vidéos · 7 jours', tiktok: '41 vidéos · 7 jours', chrome: '12 sites · 7 jours' };
  function showPanel(name) {
    if (!titles[name]) return;
    document.querySelectorAll('.demo-panel').forEach((panel) => panel.classList.toggle('active', panel.id === `panel-${name}`));
    document.querySelectorAll('.dash-sidebar nav button').forEach((button) => {
      const selected = button.dataset.panel === name;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-current', selected ? 'page' : 'false');
    });
    const title = document.querySelector('#panel-title');
    if (title) title.textContent = titles[name];
    document.querySelectorAll('.dash-sidebar .app-tile').forEach((tile) => tile.classList.toggle('active', tile.dataset.panel === name));
    // Ré-applique le filtre de période au panneau qui vient d'apparaître.
    const activeFilter = document.querySelector('.date-filter button.active');
    if (activeFilter) {
      const range = activeFilter.dataset.range;
      document.querySelectorAll('.demo-panel.active [data-range]').forEach((item) => {
        item.style.display = (range === 'all' || item.dataset.range === range) ? '' : 'none';
      });
    }
  }
  document.querySelectorAll('[data-panel]').forEach((button) => button.addEventListener('click', () => showPanel(button.dataset.panel)));
  document.querySelectorAll('[data-open]').forEach((button) => button.addEventListener('click', () => showPanel(button.dataset.open)));

  // Filtre de période : filtre les listes affichées sans recharger la démo.
  const dateFilter = document.querySelector('.date-filter');
  dateFilter?.querySelectorAll('button').forEach((button) => button.addEventListener('click', () => {
    dateFilter.querySelectorAll('button').forEach((other) => {
      other.classList.toggle('active', other === button);
      other.setAttribute('aria-pressed', String(other === button));
    });
    const range = button.dataset.range;
    document.querySelectorAll('.demo-panel.active [data-range]').forEach((item) => {
      item.style.display = (range === 'all' || item.dataset.range === range) ? '' : 'none';
    });
  }));

  // Onglets du journal d'appels (Tous / Manqués / Entrants / Sortants).
  document.querySelectorAll('.call-tabs button').forEach((button) => button.addEventListener('click', () => {
    document.querySelectorAll('.call-tabs button').forEach((other) => {
      const selected = other === button;
      other.classList.toggle('active', selected);
      other.setAttribute('aria-pressed', String(selected));
    });
    const dir = button.dataset.call;
    document.querySelectorAll('#panel-calls .call-log li').forEach((item) => {
      item.style.display = (dir === 'all' || item.dataset.dir === dir) ? '' : 'none';
    });
  }));

  // Discussions WhatsApp : changer la conversation affichée.
  const waThreads = {
    groupe: { title: 'Les Papillons CM2', sub: 'Karim, Fatou, Ethan, Aya et 2 autres', avatar: 'assets/img/avatars/copine.jpg', day: 'AUJOURD’HUI', msgs: [
      { who: 'them', sender: 'Karim', text: 'Le contrôle de maths, c’est demain ou jeudi ?', time: '16:20' },
      { who: 'them', sender: 'Fatou', text: 'Demain ! J’ai fait un résumé des tables, je le donne à la récré.', time: '16:24' },
      { who: 'me', text: 'Merci Fatou 🙏 Je révise ce soir.', time: '16:26 ✓✓' },
      { who: 'them', sender: 'Ethan', text: 'Qui vient au match samedi ? L’entraîneur attend 8 joueurs.', time: '16:31' },
      { who: 'me', text: 'Moi ! Je confirme dès que papa dit oui.', time: '16:33 ✓✓' },
      { who: 'them', sender: 'Maître Diallo', text: 'Rappel : sortie au parc du Banco vendredi. Apportez une gourde et un chapeau.', time: '18:02' }
    ]},
    fatou: { title: 'Fatou Amani', sub: 'en ligne', avatar: 'assets/img/avatars/fatou.jpg', day: 'HIER', msgs: [
      { who: 'them', sender: null, text: 'Salit ! J’ai fini le résumé des tables 📚', time: '19:02' },
      { who: 'me', text: 'Trop gentille ! Tu me le passes demain à la récré ?', time: '19:10 ✓✓' },
      { who: 'them', sender: null, text: 'Oui, je l’apporte. Bon courage pour ce soir 😊', time: '19:12' }
    ]},
    karim: { title: 'Karim Diallo', sub: 'vu à 16:04', avatar: 'assets/img/avatars/karim.jpg', day: 'DIMANCHE', msgs: [
      { who: 'them', sender: null, text: 'Salut Aya ! On joue au foot samedi, tu viens ?', time: '15:58' },
      { who: 'me', text: 'Oui ! Je demande à maman ce soir.', time: '16:01 ✓✓' },
      { who: 'them', sender: null, text: 'Cool 🙌 Apporte le ballon si tu peux.', time: '16:02' },
      { who: 'me', text: 'D’accord, à samedi !', time: '16:04 ✓✓' }
    ]},
    maitre: { title: 'Maître Diallo', sub: 'École Les Papillons', avatar: 'assets/img/avatars/maitre.jpg', day: '08 DÉCEMBRE', msgs: [
      { who: 'them', sender: null, text: 'Bonjour Aya, n’oublie pas la leçon de calcul pour demain.', time: '17:30' },
      { who: 'me', text: 'Bien reçu, monsieur. Merci !', time: '17:45 ✓✓' }
    ]}
  };
  document.querySelectorAll('.wa-thread').forEach((button) => button.addEventListener('click', () => {
    const data = waThreads[button.dataset.thread];
    if (!data) return;
    document.querySelectorAll('.wa-thread').forEach((other) => other.classList.toggle('active', other === button));
    const title = document.querySelector('#wa-title');
    const sub = document.querySelector('#wa-sub');
    const avatar = document.querySelector('#wa-avatar');
    const bubbles = document.querySelector('#wa-bubbles');
    if (title) title.textContent = data.title;
    if (sub) sub.textContent = data.sub;
    if (avatar) avatar.src = data.avatar;
    if (bubbles) {
      bubbles.innerHTML = '<span class="wa-day">' + data.day + '</span>' + data.msgs.map((m) =>
        '<div class="wa-bubble ' + m.who + '">' + (m.sender ? '<span class="wa-sender">' + m.sender + '</span>' : '') + m.text + '<time>' + m.time + '</time></div>'
      ).join('');
    }
  }));

  // Boutons télécharger photos (démo) : simple confirmation locale.
  document.querySelectorAll('.photo-grid .dl-btn').forEach((button) => button.addEventListener('click', () => {
    const original = button.textContent;
    button.textContent = '✓';
    button.disabled = true;
    window.setTimeout(() => { button.textContent = original; button.disabled = false; }, 900);
  }));

  // Entrées séquencées avec Motion. Sans JS ou avec réduction des mouvements,
  // le contenu reste visible et n'est jamais masqué par une animation en attente.
  if (motionAvailable && !reducedMotion) {
    const { animate, inView, stagger } = window.Motion;
    animate('.hero-copy > *', { opacity: [0, 1], transform: ['translateY(20px)', 'translateY(0px)'] }, { duration: .65, delay: stagger(.1), ease: 'easeOut' });
    animate('.phone-frame', { opacity: [0, 1], transform: ['rotate(-2deg) translateY(22px)', 'rotate(2deg) translateY(0px)'] }, { duration: .85, delay: .15, ease: 'easeOut' });
    animate('.float-note', { opacity: [0, 1], scale: [.84, 1] }, { duration: .45, delay: stagger(.14, { start: .65 }) });
    const reveal = (selector, offset = 18) => {
      inView(selector, (element) => {
        animate(element, { opacity: [0, 1], transform: [`translateY(${offset}px)`, 'translateY(0px)'] }, { duration: .5, ease: 'easeOut' });
      }, { margin: '0px 0px -35px 0px' });
    };
    document.querySelectorAll('.section-heading, .feature, .steps li, .price-card, .accordion details, .how-grid > div, .faq-grid > div, .dashboard, .proof-strip p').forEach(reveal);
    document.querySelectorAll('.quick-stats strong').forEach((element) => {
      animate(element, { opacity: [0, 1], scale: [.8, 1] }, { duration: .55, delay: .8 });
    });
  }

  const dialog = document.querySelector('#payment-dialog');
  document.querySelectorAll('.plan-button').forEach((button) => button.addEventListener('click', () => {
    document.querySelector('#selected-plan').textContent = button.dataset.plan;
    if (typeof dialog?.showModal === 'function') dialog.showModal();
    else window.location.href = 'mailto:audelakessy225@gmail.com?subject=Traka%20—%20abonnement';
  }));
  document.querySelector('.dialog-close')?.addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', (event) => {
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });

  // ----- Carte réelle (Leaflet + OpenStreetMap), trajet fictif à Cocody, Abidjan -----
  const mapEl = document.querySelector('#traka-map');
  const location = document.querySelector('#demo-location');
  const syncTime = document.querySelector('#demo-sync-time');
  const sceneLabel = document.querySelector('#demo-scene-label');
  const playButton = document.querySelector('#demo-play');
  let map = null, liveMarker = null, trail = null;
  let routeAnimation = null, paused = false, playing = false, pendingScene = null, mapReady = false;

  // Trajet fictif : Riviera Palmeraie -> École Les Papillons (Cocody, Abidjan)
  const ROUTE = [
    [5.39042, -3.98655], [5.39210, -3.98470], [5.39355, -3.98285],
    [5.39490, -3.98110], [5.39610, -3.97980], [5.39760, -3.97860],
    [5.39900, -3.97710], [5.40040, -3.97550], [5.40160, -3.97400]
  ];
  const HOME = ROUTE[0], SCHOOL = ROUTE[ROUTE.length - 1];

  function liveIcon() {
    return window.L.divIcon({ className: '', html: '<div class="live-dot"><span></span></div>', iconSize: [16, 16], iconAnchor: [8, 8] });
  }

  function pointAt(progress) {
    if (!map || !liveMarker) return;
    const seg = Math.min(ROUTE.length - 1, Math.max(0, progress * (ROUTE.length - 1)));
    const i = Math.floor(seg), t = seg - i;
    const a = ROUTE[i], b = ROUTE[Math.min(i + 1, ROUTE.length - 1)];
    const lat = a[0] + (b[0] - a[0]) * t, lng = a[1] + (b[1] - a[1]) * t;
    liveMarker.setLatLng([lat, lng]);
    return [lat, lng];
  }

  function initMap() {
    if (!mapEl || map) return;
    if (typeof window.L !== 'function') return;
    map = window.L.map(mapEl, { zoomControl: false, attributionControl: true, scrollWheelZoom: false });
    map.fitBounds(window.L.latLngBounds(ROUTE).pad(.45));
    window.L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(map);
    window.L.circle(SCHOOL, { radius: 250, color: '#147a64', weight: 2, fillColor: '#147a64', fillOpacity: .08 }).addTo(map).bindTooltip('École Les Papillons · zone de confiance');
    window.L.circle(HOME, { radius: 200, color: '#ed7d4b', weight: 2, fillColor: '#ed7d4b', fillOpacity: .07 }).addTo(map).bindTooltip('Maison · zone de confiance');
    window.L.circleMarker(HOME, { radius: 7, color: '#fff', weight: 3, fillColor: '#ed7d4b', fillOpacity: 1 }).addTo(map);
    window.L.polyline(ROUTE, { color: '#147a64', weight: 4, opacity: .85, dashArray: '6 10' }).addTo(map);
    trail = window.L.polyline([], { color: '#ed7d4b', weight: 5, opacity: .9 }).addTo(map);
    liveMarker = window.L.marker(HOME, { icon: liveIcon(), zIndexOffset: 500 }).addTo(map);
    mapReady = true;
  }

  function updateDemo(progress) {
    const p = pointAt(progress);
    if (p && trail) {
      const pts = [];
      const seg = progress * (ROUTE.length - 1);
      for (let i = 0; i <= Math.floor(seg); i++) pts.push(ROUTE[i]);
      pts.push(p);
      trail.setLatLngs(pts);
    }
    const labels = progress < .12 ? 'Aya quitte la maison' : progress < .82 ? 'Aya est en route vers l’école' : 'Aya arrive à l’école';
    if (sceneLabel) sceneLabel.textContent = labels;
    if (location) {
      const title = progress < .82 ? (progress < .12 ? ' Maison, Cocody' : ' En route vers l’école') : ' École Les Papillons';
      if (!location.textContent.includes(title)) location.innerHTML = '<span class="presence"></span>' + title;
      if (syncTime) syncTime.textContent = progress < .82 ? 'Trajet en cours · mise à jour à l’instant' : 'Cocody · arrivée à l’instant';
    }
  }

  function replayRoute() {
    if (!mapReady || playing) return;
    if (reducedMotion) { updateDemo(1); if (sceneLabel) sceneLabel.textContent = 'Aya est arrivée à l’école'; return; }
    playing = true; paused = false; updatePlayButton(); updateDemo(0);
    if (!motionAvailable) { updateDemo(1); playing = false; return; }
    routeAnimation = window.Motion.animate(0, 1, {
      duration: 9, ease: 'linear',
      onUpdate: updateDemo,
      onComplete: () => {
        playing = false;
        if (sceneLabel) sceneLabel.textContent = 'Aya est à l’école · trajet terminé';
        pendingScene = window.setTimeout(() => { if (!paused && !document.hidden) replayRoute(); }, 13000);
      }
    });
  }

  function updatePlayButton() {
    if (!playButton) return;
    playButton.innerHTML = paused ? '▶ <span>Reprendre</span>' : 'Ⅱ <span>Pause</span>';
    playButton.setAttribute('aria-label', paused ? 'Reprendre la simulation' : 'Mettre la simulation en pause');
    playButton.setAttribute('aria-pressed', String(paused));
  }

  function togglePause() {
    paused = !paused;
    if (paused) { if (pendingScene) { window.clearTimeout(pendingScene); pendingScene = null; } routeAnimation?.pause(); }
    else if (playing) routeAnimation?.resume();
    else replayRoute();
    updatePlayButton();
  }
  playButton?.addEventListener('click', togglePause);
  document.querySelector('#replay-route')?.addEventListener('click', () => {
    routeAnimation?.stop();
    if (pendingScene) window.clearTimeout(pendingScene);
    playing = false; paused = false; replayRoute();
  });
  document.querySelector('.refresh-demo')?.addEventListener('click', (event) => {
    const button = event.currentTarget;
    button.textContent = '✓ À jour';
    button.disabled = true;
    window.setTimeout(() => { button.innerHTML = '↻ <span>Actualiser</span>'; button.disabled = false; }, 1200);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) routeAnimation?.pause();
    else if (!paused) routeAnimation?.resume();
  });
  if (mapEl) {
    const boot = () => { initMap(); if (!mapReady) { window.setTimeout(boot, 400); return; } replayRoute(); };
    boot();
  }
})();
