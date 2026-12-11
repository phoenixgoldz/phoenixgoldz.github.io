import images from './images.json' with { type: 'json' };

const shapes = {
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  external: '<path d="M14 4h6v6m0-6L10 14M10 4H4v16h16v-6"/>',
  play: '<path d="m9 5 11 7-11 7z"/>',
  controller: '<path d="M6 7h12c3 0 5 10 3 11-2 1-4-3-5-3H8c-1 0-3 4-5 3C1 17 3 7 6 7Z"/><path d="M6 10v4m-2-2h4m8-1h.01m3 3h.01"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  chevron: '<path d="m9 5 7 7-7 7"/>',
  heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/>',
  steam: '<circle cx="12" cy="12" r="9"/><circle cx="15" cy="9.5" r="2.5"/><path d="m3.5 14.5 5 2a2.5 2.5 0 1 0 1.2-3.4L13 10.5"/>',
  users: '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5a3 3 0 0 1 0 6m2 3c2 .7 3 3 3 6"/>',
  bolt: '<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H5a3 3 0 0 0 3 4m8-4h3a3 3 0 0 1-3 4M12 13v4m-4 3h8"/>',
  cloud: '<path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9.5 4.3 4.3 0 0 0 7 18Z"/>',
  map: '<path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14m6-12v14"/>',
  shuffle: '<path d="M4 7h3c4 0 6 10 10 10h3m0 0-3-3m3 3-3 3M4 17h3c1.5 0 2.6-1.3 3.6-3M14 9.6C15 8.3 16 7 17 7h3m0 0-3-3m3 3-3 3"/>',
  bomb: '<circle cx="11" cy="14" r="6"/><path d="m15 9 2-2m0 0 1-1m-1 1 2 2M18 4l1-1"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  grid: '<path d="M4 4h7v7H4zm9 0h7v7h-7zM4 13h7v7H4zm9 0h7v7h-7z"/>',
  robot: '<rect x="5" y="8" width="14" height="11" rx="2"/><path d="M12 4v4M9 13h.01M15 13h.01M9 16h6"/>',
};
export const icon = (name, cls = '') => `<svg class="icon ${cls}" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes[name] || shapes.arrow}</svg>`;

export const hasImage = (name) => Boolean(images[name]);
export const imageInfo = (name) => images[name];
export const imageUrl = (name) => `assets/images/${images[name]?.file || `${name}.webp`}`;

// Images keep their own aspect ratio. Nothing is cropped or stretched by the markup.
export const image = (name, alt, { className = '', priority = false, sizes = '(max-width: 760px) 100vw, 50vw' } = {}) => {
  const info = images[name];
  if (!info) throw new Error(`Unknown image: ${name}`);
  const file = imageUrl(name);
  const small = info.small === false ? '' : (info.small || (info.file ? '' : (info.width > 800 ? `${name}-small.webp` : '')));
  const variants = small ? ` srcset="assets/images/${small} 640w, ${file} ${info.width}w" sizes="${sizes}"` : '';
  return `<img class="${className}" src="${file}"${variants} alt="${alt}" width="${info.width}" height="${info.height}" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
};

// Official artwork that hasn't been added to the repository yet renders as a styled title
// panel. Drop the file into public/assets/images, run `npm run art`, and the real art appears.
export const art = (name, alt, { className = '', sizes, priority, title = '', kicker = '', accent = '', ratio = '1232 / 706', fallbackImage } = {}) => {
  if (images[name]) return image(name, alt, { className, sizes, priority });
  if (fallbackImage && images[fallbackImage]) return image(fallbackImage, alt, { className, sizes, priority });
  return `<div class="art-slot ${className}" data-art-slot="${name}"${accent ? ` data-accent="${accent}"` : ''} style="aspect-ratio:${ratio}"${alt ? ` role="img" aria-label="${alt}"` : ' aria-hidden="true"'}><span class="art-slot-kicker">${kicker}</span><span class="art-slot-title">${title}</span></div>`;
};

export const button = (href, label, { secondary = false, ghost = false, external = false, play = false, iconName, className = '' } = {}) => `<a class="button${secondary ? ' button-secondary' : ''}${ghost ? ' button-ghost' : ''}${className ? ` ${className}` : ''}" href="${href}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${play ? icon('play') : ''}${iconName ? icon(iconName) : ''}<span>${label}</span>${external ? icon('external') : (play || iconName ? '' : icon('arrow'))}${external ? '<span class="visually-hidden"> (opens Steam in a new tab)</span>' : ''}</a>`;
export const steamButton = (href, label, opts = {}) => button(href, label, { external: true, iconName: 'steam', ...opts });
export const sectionHeading = (eyebrow, title, text = '', id = '') => `<div class="section-heading reveal"><p class="eyebrow">${eyebrow}</p><h2${id ? ` id="${id}"` : ''}>${title}</h2>${text ? `<p>${text}</p>` : ''}</div>`;
export const status = (statusName, label) => `<span class="status status-${statusName}">${statusName === 'available' ? '<span class="live-dot" aria-hidden="true"></span>' : ''}${label}</span>`;
export const galleryItem = (name, alt, caption, kind = 'Gameplay') => `<figure class="gallery-item"><a class="gallery-link" href="${imageUrl(name)}" data-gallery data-caption="${caption}" aria-label="Enlarge: ${caption}">${image(name, alt, { sizes: '(max-width: 760px) 100vw, 50vw' })}<span class="media-tag">${kind}</span><span class="gallery-enlarge">${icon('plus')}<span>View</span></span></a><figcaption>${caption}</figcaption></figure>`;

// Trailer: the official poster with a play button. Steam's video stream loads only after someone presses
// play, in the browser's own video player (controls, fullscreen, no autoplay). Browsers that can't play
// Steam's stream show the Watch on Steam link inside the frame; the same link always sits under it.
export const trailer = (site) => `<div class="video-frame" data-trailer="${site.trailer.hls}" data-trailer-title="${site.trailer.title}" data-trailer-poster="${imageUrl(site.trailer.poster)}" data-trailer-fallback="${site.steam}">${image(site.trailer.poster, '', { className: 'video-poster', sizes: '(max-width: 1100px) 100vw, 1100px' })}<button class="video-play" type="button" aria-label="Play the ${site.trailer.title}. Streams from Steam.">${icon('play')}<span>Watch the trailer</span></button><span class="media-tag">Trailer</span></div><p class="fine-print video-note">Streams from Steam after you press play. <a href="${site.steam}" target="_blank" rel="noopener noreferrer">Watch on Steam</a></p>`;
