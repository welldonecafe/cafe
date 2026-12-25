const root = document.documentElement, bolt = document.getElementById('bolt');
const sync = () => bolt.setAttribute('aria-pressed', root.dataset.theme === 'dark');
sync();
bolt.onclick = () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { sessionStorage['wd-theme'] = root.dataset.theme; } catch (e) {}
  sync();
};

const list = document.getElementById('feed');
let loading = !!list, limit = 7;
const more = document.getElementById('more');
const icon = d => '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="' + d + '"/></svg>';
const PLAY = icon('M3 1.5v9L10.5 6z'), CLOSE = icon('M2 3l1-1 3 3 3-3 1 1-3 3 3 3-1 1-3-3-3 3-1-1 3-3z');

// Turns an mp3, video, YouTube or Vimeo link into something playable
function media(url, type = '') {
  let u;
  try { u = new URL(url, location.href); } catch (e) { return; }
  if (!/^https?:$/.test(u.protocol)) return;
  const host = u.hostname.replace(/^(www|m|music)\./, '');
  let id;
  if (host === 'youtu.be') id = u.pathname.slice(1);
  else if (host === 'youtube.com') id = u.searchParams.get('v') || (u.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]+)/) || [])[1];
  if (/^[\w-]{11}$/.test(id)) return { tag: 'iframe', src: 'https://www.youtube-nocookie.com/embed/' + id };
  const vimeo = host === 'vimeo.com' && u.pathname.match(/^\/(\d+)\/?$/);
  if (vimeo) return { tag: 'iframe', src: 'https://player.vimeo.com/video/' + vimeo[1] };
  if (type.startsWith('audio/') || /\.(mp3|m4a|ogg|wav)$/i.test(u.pathname)) return { tag: 'audio', src: u.href };
  if (type.startsWith('video/') || /\.(mp4|webm)$/i.test(u.pathname)) return { tag: 'video', src: u.href };
}

function player(m, autoplay) {
  const el = document.createElement(m.tag);
  el.className = 'player';
  if (m.tag === 'iframe') {
    el.title = 'Video player';
    el.referrerPolicy = 'strict-origin-when-cross-origin';
    el.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    el.src = m.src + (autoplay ? '?autoplay=1' : '');
  } else {
    el.controls = true; el.preload = 'none'; el.playsInline = true;
    el.src = m.src; el.autoplay = autoplay;
  }
  return el;
}

// One player open at a time; nothing loads until play is tapped
let open;
const close = () => {
  if (!open) return;
  open.el.remove(); open.btn.innerHTML = PLAY; open = null;
};
function playButton(li, m, title) {
  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'play'; btn.innerHTML = PLAY;
  btn.setAttribute('aria-label', 'Play or close ' + title);
  btn.onclick = () => {
    const same = open && open.btn === btn;
    close();
    if (same) return;
    open = { btn, el: player(m, true) };
    btn.innerHTML = CLOSE;
    li.append(open.el);
  };
  li.append(btn);
  // Tapping the title does the same; modified clicks still open the link
  li.querySelector('a').onclick = e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    btn.click();
  };
}

// The URL anchor is the filter: #faith, #blog, #media or #d-2026-12-07
const KINDS = { blog: 'Blog', projects: 'Projects', media: 'Media' };
const crumb = document.getElementById('crumb');
const crumbBase = crumb ? crumb.getAttribute('href') : '';
const apply = () => {
  const h = location.hash.slice(1);
  let shown = 0;
  document.querySelectorAll('[data-kind]').forEach(li => {
    const match = !h || (KINDS[h] ? li.dataset.kind === KINDS[h]
      : h.startsWith('d-') ? li.dataset.date === h.slice(2) : li.dataset.slug === h);
    if (match) shown++;
    li.hidden = !match || shown > limit;
    if (li.hidden && open && li.contains(open.el)) close();
  });
  document.querySelectorAll('[data-filter] button').forEach(x =>
    x.setAttribute('aria-pressed', !!h && x.dataset.v.toLowerCase() === h));
  if (crumb) {
    crumb.textContent = h.replace(/^d-/, '') || 'feeds';
    crumb.href = h ? '#' + h : crumbBase;
  }
  if (more) more.hidden = shown <= limit;
  const empty = document.querySelector('.empty');
  if (empty) {
    empty.textContent = loading ? 'Loading feeds…' : 'Nothing in this folder yet.';
    empty.hidden = !loading && shown > 0;
  }
};
document.querySelectorAll('[data-filter] button').forEach(b => b.onclick = () => {
  const v = b.dataset.v.toLowerCase();
  const active = location.hash.slice(1) === v;
  history.pushState(null, '', active ? location.pathname : '#' + v);
  limit = 7;
  apply();
});
const reroute = () => { limit = 7; apply(); };
addEventListener('hashchange', reroute);
addEventListener('popstate', reroute);
if (more) more.onclick = () => { limit += 7; apply(); };

async function loadFeeds() {
  const results = await Promise.allSettled((window.FEEDS || []).map(async f => {
    const r = await fetch('https://api.rss2json.com/v1/api.json?rss_url=' + encodeURIComponent(f.url));
    const d = await r.json();
    if (d.status !== 'ok') throw new Error(f.name);
    const proj = f.type === 'Projects';
    return d.items.slice(0, proj ? 1 : 2).map((i, rank) => {
      let label = i.title;
      if (proj) {
        if (!label.toLowerCase().includes(f.name.toLowerCase())) label = f.name + ' - ' + label;
        if (label.length > 44) label = label.slice(0, 43) + '…';
      }
      return { ...i, label, rank, type: f.type, source: f.name };
    });
  }));
  for (const i of results.flatMap(r => r.value || [])) {
    if (!/^https?:/.test(i.link)) continue;
    const li = document.createElement('li');
    const type = /^(video|music|media)$/i.test(i.type) ? 'Media' : i.type === 'Website' ? 'Projects' : i.type;
    li.dataset.kind = type;
    li.dataset.rank = i.rank;
    li.dataset.date = i.pubDate.slice(0, 10);
    const add = (tag, text, cls = '') => {
      const el = document.createElement(tag);
      el.textContent = text; el.className = cls; li.append(el); return el;
    };
    const a = add('a', i.label);
    a.href = i.link; a.title = i.title;
    a.target = '_blank'; a.rel = 'noopener noreferrer';
    const e = i.enclosure || {};
    const m = (e.link && media(e.link, e.type || '')) || media(i.link);
    if (m) playButton(li, m, i.title);
    add('a', type.toLowerCase() + '/', 'dir').href = '#' + type.toLowerCase();
    add('time', li.dataset.date);
    list.append(li);
  }
  // Newest first, alternating articles and media while both last
  const sorted = [...list.children].sort((a, b) => b.dataset.date.localeCompare(a.dataset.date));
  const videos = sorted.filter(li => li.dataset.kind === 'Media');
  videos.sort((a, b) => a.dataset.rank - b.dataset.rank); // rotate between sources
  const other = sorted.filter(li => li.dataset.kind !== 'Media');
  const [first, second] = sorted[0] && sorted[0].dataset.kind === 'Media' ? [videos, other] : [other, videos];
  for (let n = 0; n < Math.max(first.length, second.length); n++) {
    list.append(...[first[n], second[n]].filter(Boolean));
  }
  loading = false;
  apply();
}
apply();
if (list) loadFeeds();

// External links inside posts open in a new tab; media links also get a player underneath
document.querySelectorAll('article a[href]').forEach(a => {
  if (a.closest('.meta')) return;
  let u;
  try { u = new URL(a.href, location.href); } catch (e) { return; }
  if (/^https?:$/.test(u.protocol) && u.origin !== location.origin) {
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  }
});
document.querySelectorAll('article p a[href]').forEach(a => {
  const m = media(a.href);
  if (m) a.closest('p').after(player(m, false));
});

// FormSubmit AJAX contact forms (footer dropdown on all pages + /contact/ page)
document.querySelectorAll('form[data-formsubmit]').forEach(form => {
  const status = form.querySelector('.confirm');
  const btn = form.querySelector('button[type="submit"]');
  const label = btn ? btn.textContent : 'Send message';
  form.addEventListener('input', () => {
    if (status && !status.hidden) status.hidden = true;
  });
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (data._honey) return;
    if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }
    if (status) { status.hidden = true; status.textContent = ''; }
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${form.dataset.formsubmit}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      });
      const out = await res.json().catch(() => ({}));
      if (!res.ok || out.success === false || out.success === 'false') {
        throw new Error(out.message || 'Send failed');
      }
      form.reset();
      if (status) {
        status.textContent = 'Message sent. Thanks for reaching out!';
        status.hidden = false;
      }
    } catch (err) {
      if (status) {
        status.textContent = err && err.message && /activat/i.test(err.message)
          ? err.message
          : 'Something went wrong. Please try again.';
        status.hidden = false;
      }
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = label; }
    }
  });
});
