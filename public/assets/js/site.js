(() => {
  'use strict';
  document.documentElement.classList.add('js');

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-navigation');
  const label = document.querySelector('[data-menu-label]');
  const closeMenu = (restoreFocus = false) => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    label.textContent = 'Menu';
    if (restoreFocus) toggle.focus();
  };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
    label.textContent = open ? 'Close' : 'Menu';
  });
  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.site-header')) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') closeMenu(true);
  });
  const desktop = window.matchMedia('(min-width: 1001px)');
  desktop.addEventListener('change', () => closeMenu());

  // The trailer loads from YouTube's privacy-enhanced domain only after someone presses play.
  document.querySelectorAll('[data-video]').forEach((frame) => {
    const play = frame.querySelector('.video-play');
    if (!play) return;
    play.addEventListener('click', () => {
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${frame.dataset.video}?autoplay=1&rel=0`;
      iframe.title = frame.dataset.videoTitle || 'Trailer';
      iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.allowFullscreen = true;
      frame.replaceChildren(iframe);
      iframe.focus();
    });
  });

  // Seasonal event and dated news: the build writes the dates, and the visitor's clock picks what shows.
  // After the event ends, the event panel hides and the standard panel (if any) takes its place.
  // Without JavaScript the event panel stays visible and every news card keeps its place.
  const now = Date.now();
  document.querySelectorAll('[data-season-end]').forEach((wrap) => {
    const start = Date.parse(wrap.dataset.seasonStart);
    const end = Date.parse(wrap.dataset.seasonEnd);
    if (Number.isNaN(start) || Number.isNaN(end)) return;
    const event = wrap.querySelector('[data-season="event"]');
    const standard = wrap.querySelector('[data-season="standard"]');
    if (now >= end) {
      if (event) event.hidden = true;
      if (standard) standard.hidden = false;
      return;
    }
    const eyebrow = wrap.querySelector('[data-season-eyebrow]');
    if (eyebrow) eyebrow.textContent = now >= start ? eyebrow.dataset.labelLive : eyebrow.dataset.labelSoon;
  });
  document.querySelectorAll('[data-news-end]').forEach((card) => {
    const start = Date.parse(card.dataset.newsStart);
    const end = Date.parse(card.dataset.newsEnd);
    if (Number.isNaN(start) || Number.isNaN(end)) return;
    const tag = card.querySelector('[data-news-tag]');
    if (now < start) return;
    if (now < end) { if (tag) tag.textContent = 'On now'; return; }
    if (tag) tag.remove();
    // On the news page, a finished event moves from Coming up to the top of Recent news.
    const recent = document.querySelector('[data-news-archive]');
    const upcoming = card.closest('[data-news-upcoming]');
    if (recent && upcoming) {
      recent.prepend(card);
      if (!upcoming.querySelector('.news-card')) upcoming.closest('section').hidden = true;
    }
  });

  // Gentle reveal as sections scroll into view. Skipped entirely for reduced motion.
  const revealables = document.querySelectorAll('.reveal');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) {
    revealables.forEach((element) => element.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealables.forEach((element) => observer.observe(element));
  }

  const dialog = document.querySelector('[data-lightbox]');
  const links = [...document.querySelectorAll('[data-gallery]')];
  if (!dialog || !links.length || typeof dialog.showModal !== 'function') return;
  const picture = dialog.querySelector('[data-lightbox-image]');
  const caption = dialog.querySelector('[data-lightbox-caption]');
  const count = dialog.querySelector('[data-gallery-count]');
  let selected = 0;
  let trigger;
  const showImage = (index) => {
    selected = (index + links.length) % links.length;
    const link = links[selected];
    picture.src = link.href;
    picture.alt = link.querySelector('img').alt;
    caption.textContent = link.dataset.caption;
    count.textContent = `${selected + 1} / ${links.length}`;
  };
  links.forEach((link, index) => link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    trigger = link;
    showImage(index);
    dialog.showModal();
  }));
  dialog.querySelector('[data-gallery-prev]').addEventListener('click', () => showImage(selected - 1));
  dialog.querySelector('[data-gallery-next]').addEventListener('click', () => showImage(selected + 1));
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') { event.preventDefault(); showImage(selected + 1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); showImage(selected - 1); }
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    }
  });
  dialog.addEventListener('close', () => trigger?.focus());
})();
