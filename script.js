(() => {
  const menu = document.getElementById('navbar-menu');
  const toggle = document.getElementById('navbar-toggle');
  if (menu && toggle) {
    const setOpen = open => {
      menu.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false); toggle.focus();
      }
    });
  }
  const buttons = [...document.querySelectorAll('.filter-btn')];
  const cards = [...document.querySelectorAll('.project-card')];
  const status = document.getElementById('filter-status');
  const grid = document.querySelector('.projects-grid');
  function filter(category) {
    let count = 0;
    buttons.forEach(button => {
      const selected = button.dataset.filter === category;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    cards.forEach(card => {
      const show = category === 'all' || card.dataset.category === category;
      card.hidden = !show;
      if (show) count++;
    });
    grid.dataset.filtered = String(category !== 'all');
    grid.dataset.count = String(count);
    status.textContent = category === 'all' ? 'Showing all ' + count + ' projects' : 'Showing ' + count + ' ' + category.toLowerCase() + ' project' + (count === 1 ? '' : 's');
  }
  buttons.forEach(button => button.addEventListener('click', () => filter(button.dataset.filter)));

  const dialog = document.getElementById('work-view');
  const image = dialog.querySelector('img');
  const title = document.getElementById('work-title');
  const close = document.getElementById('close-preview');
  let trigger = null;
  document.querySelectorAll('.work-shot').forEach(button => button.addEventListener('click', () => {
    trigger = button;
    const preview = button.querySelector('img');
    image.src = preview.currentSrc || preview.src;
    image.alt = preview.alt;
    title.textContent = button.closest('.project-card').querySelector('h3').textContent;
    dialog.showModal();
    close.focus();
  }));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { if (trigger) trigger.focus(); });

  const form = document.getElementById('contact-form');
  // The downloaded/local design preview has no Netlify form-processing server.
  // Allow ordinary native form submission on the deployed portfolio only.
  if (form && (location.protocol === 'file:' ||
      ['localhost', '127.0.0.1', '::1'].includes(location.hostname))) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      document.getElementById('form-status').textContent =
        'This is a local preview. The contact form accepts messages on the deployed Netlify site. You can also email keshradamora@gmail.com.';
    });
  }

  document.getElementById('year').textContent = String(new Date().getFullYear());
  if ('IntersectionObserver' in window) {
    const links = [...document.querySelectorAll('.nav-links a')];
    const regions = links.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) links.forEach(link => {
          if (link.getAttribute('href') === '#' + entry.target.id) link.setAttribute('aria-current','location');
          else link.removeAttribute('aria-current');
        });
      }
    }, { rootMargin: '-20% 0px -65% 0px' });
    regions.forEach(region => observer.observe(region));
  }
})();
