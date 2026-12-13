(() => {
  'use strict';

  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#main-nav');
  menuButton?.addEventListener('click', () => {
    const open = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
  });
  navigation?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  }));

  const titles = {
    overview: 'La journée d’Aya',
    history: 'Les trajets d’Aya',
    zones: 'Les zones de confiance',
    apps: 'Le temps d’écran'
  };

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
  }

  document.querySelectorAll('[data-panel]').forEach((button) => button.addEventListener('click', () => showPanel(button.dataset.panel)));
  document.querySelectorAll('[data-open]').forEach((button) => button.addEventListener('click', () => showPanel(button.dataset.open)));
  document.querySelector('.refresh-demo')?.addEventListener('click', (event) => {
    const button = event.currentTarget;
    button.textContent = '✓ À jour';
    button.disabled = true;
    window.setTimeout(() => {
      button.innerHTML = '↻ <span>Actualiser</span>';
      button.disabled = false;
    }, 1300);
  });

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
})();
