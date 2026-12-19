// Turns the BBCode that Steam news posts are written in into plain text and safe HTML.
// Everything is escaped first; only a short list of known tags becomes markup. Pictures and videos
// are left out (the site never hotlinks Steam images), and links are kept only when allowLink says so.

// Steam's placeholder for its own image server; images are never copied, so the address is removed too.
const clanImage = /\{STEAM_CLAN_IMAGE\}\S*/g;
const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const known = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'b', 'i', 'u', 's', 'strike', 'url', 'list', 'olist', 'ul', 'ol', '*', 'li', 'p', 'hr', 'img', 'previewyoutube', 'video', 'quote', 'code', 'noparse', 'spoiler', 'table', 'tr', 'th', 'td', 'emoticon', 'carousel', 'dynamiclink']);
const dropped = new Set(['img', 'previewyoutube', 'video', 'emoticon', 'carousel', 'dynamiclink']);
const voids = new Set(['hr', '*']);
const lists = new Set(['list', 'olist', 'ul', 'ol']);
const blocks = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'list', 'olist', 'ul', 'ol', 'p', 'hr', 'quote', 'code', 'table', 'tr', 'li']);
const alias = { strike: 's', ul: 'list', ol: 'olist', '*': 'li' };

// Builds a small tree: { tag, attr, children } nodes and plain strings. Unclosed tags close at the end;
// stray closing tags are ignored; an unknown [tag] stays as ordinary text.
export function parse(source = '') {
  const root = { tag: 'root', children: [] };
  const stack = [root];
  const top = () => stack[stack.length - 1];
  // [tag], [/tag], [tag=value] and the newer [tag attr="value" ...] form.
  const pattern = /\[(\/?)([a-z0-9*]+)(?:=("[^"]*"|[^\]\s]*)|((?:\s+[a-z_-]+="[^"]*")+))?\s*\]/gi;
  let last = 0;
  for (const match of source.matchAll(pattern)) {
    const [whole, closing, rawName, value, attributes] = match;
    // Only a link's address matters here; alignment and other attributes are ignored.
    const attr = value ?? attributes?.match(/\b(?:href|url)="([^"]*)"/i)?.[1];
    const name = rawName.toLowerCase();
    if (!known.has(name)) continue;
    if (match.index > last) top().children.push(source.slice(last, match.index));
    last = match.index + whole.length;
    const tag = alias[name] || name;
    if (closing) {
      const at = stack.map((node) => node.tag).lastIndexOf(tag);
      if (at > 0) stack.length = at;
      continue;
    }
    if (tag === 'li') {
      // A list item ends at the next item or at the end of its list.
      const listAt = stack.map((node) => node.tag).findLastIndex((t) => lists.has(t));
      if (listAt > 0) stack.length = listAt + 1;
      const item = { tag: 'li', children: [] };
      top().children.push(item);
      stack.push(item);
      continue;
    }
    const node = { tag, attr: attr?.replace(/^["']|["']$/g, '').trim(), children: [] };
    top().children.push(node);
    if (!voids.has(name)) stack.push(node);
  }
  if (last < source.length) top().children.push(source.slice(last));
  return root;
}

// Plain text, with line breaks between blocks and list items. Used for excerpts and checks.
export function toText(node) {
  if (typeof node === 'string') return node.replace(clanImage, '');
  if (dropped.has(node.tag)) return '';
  const inner = node.children.map(toText).join('');
  if (node.tag === 'li') return `\n• ${inner.trim()}\n`;
  if (node.tag === 'td' || node.tag === 'th') return `${inner.trim()} · `;
  if (node.tag === 'url' && !node.children.length) return node.attr || '';
  return blocks.has(node.tag) ? `\n${inner}\n` : inner;
}
export const bbcodeToText = (source) => toText(parse(source)).replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').replace(/\n{3,}/g, '\n\n').trim();

// Short summary for a news card: whole words, at most `limit` characters.
export function excerpt(text, limit = 200) {
  const flat = text.replace(/\s+/g, ' ').trim();
  if (flat.length <= limit) return flat;
  const cut = flat.slice(0, limit + 1).replace(/\s+\S*$/, '').replace(/[\s,;:.–—-]+$/, '');
  return `${cut}…`;
}

const linkText = (node) => node.children.map(toText).join('').trim();
const hrefOf = (node) => (node.attr || linkText(node)).trim();

function inline(node, options) {
  if (typeof node === 'string') return escape(node.replace(clanImage, '')).replace(/\r?\n/g, '<br>');
  if (dropped.has(node.tag)) return '';
  const inner = node.children.map((child) => inline(child, options)).join('');
  switch (node.tag) {
    case 'b': return inner.trim() ? `<strong>${inner}</strong>` : inner;
    case 'i': return inner.trim() ? `<em>${inner}</em>` : inner;
    case 's': return inner.trim() ? `<s>${inner}</s>` : inner;
    case 'url': {
      const href = hrefOf(node);
      const label = inner.trim() ? inner : escape(href);
      return options.allowLink(href) ? `<a href="${escape(href)}" target="_blank" rel="noopener noreferrer">${label}</a>` : label;
    }
    case 'hr': return '';
    default: return blocks.has(node.tag) ? ` ${escape(toText(node).trim())} ` : inner;
  }
}

// Renders block content. Each finished block is offered to `keep(html, text)`; a block it rejects is left out.
function render(children, options, level = 0) {
  const out = [];
  let run = [];
  const flushRun = () => {
    const html = run.map((child) => inline(child, options)).join('');
    const text = run.map(toText).join('');
    run = [];
    // Blank lines split a run of text into paragraphs.
    const htmlParts = html.split(/(?:<br>\s*){2,}/);
    const textParts = text.split(/\n\s*\n/);
    htmlParts.forEach((part, index) => {
      const cleaned = part.replace(/^(?:\s|<br>)+|(?:\s|<br>)+$/g, '');
      if (cleaned) out.push(options.keep(`<p>${cleaned}</p>`, textParts[index] ?? part));
    });
  };
  for (const child of children) {
    if (typeof child === 'string' || !blocks.has(child.tag) || dropped.has(child.tag)) { run.push(child); continue; }
    flushRun();
    out.push(block(child, options, level));
  }
  flushRun();
  return out.filter(Boolean).join('\n');
}

function block(node, options, level) {
  const text = toText(node).trim();
  switch (node.tag) {
    case 'h1': case 'h2': case 'h3': case 'h4': case 'h5': case 'h6': {
      const content = node.children.map((child) => inline(child, options)).join('').replace(/^(?:\s|<br>)+|(?:\s|<br>)+$/g, '');
      if (!content) return '';
      // Steam headings sit under the page's own section heading, so h1 becomes h3 and the rest h4.
      const tag = node.tag === 'h1' ? 'h3' : 'h4';
      return options.keep(`<${tag}>${content}</${tag}>`, text);
    }
    case 'hr': return '<hr>';
    case 'p': case 'quote': {
      const inner = render(node.children, options, level);
      return node.tag === 'quote' && inner ? `<blockquote>${inner}</blockquote>` : inner;
    }
    case 'code': return text ? options.keep(`<pre><code>${escape(text)}</code></pre>`, text) : '';
    case 'list': case 'olist': {
      const items = node.children.map((child) => {
        if (typeof child === 'string') return child.trim() ? options.keep(`<li>${escape(child.trim())}</li>`, child) : '';
        if (child.tag !== 'li') return '';
        const itemText = toText(child).trim();
        if (!itemText) return '';
        const nested = child.children.some((part) => typeof part !== 'string' && lists.has(part.tag));
        const content = nested
          ? render(child.children, { ...options, keep: (html) => html }, level + 1)
          : child.children.map((part) => inline(part, options)).join('').replace(/^(?:\s|<br>)+|(?:\s|<br>)+$/g, '');
        return options.keep(`<li>${content}</li>`, itemText);
      }).filter(Boolean);
      const tag = node.tag === 'olist' ? 'ol' : 'ul';
      return items.length ? `<${tag}>${items.join('')}</${tag}>` : '';
    }
    case 'table': case 'tr': case 'li':
      return text ? options.keep(`<p>${escape(text.replace(/\s*·\s*$/, ''))}</p>`, text) : '';
    default: return '';
  }
}

// Safe HTML for a whole post. keep(html, text) returns the html to use, or '' to leave a block out.
export function bbcodeToHtml(source, { allowLink = () => false, keep = (html) => html } = {}) {
  return render(parse(source).children, { allowLink, keep });
}
