// Mobile menu
const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
links.querySelectorAll('a:not(.sub-toggle)').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open');
  links.querySelectorAll('.has-sub.open').forEach(li => closeSub(li));
}));

// Header dropdown (Insights). Desktop opens on hover/focus via CSS; on the
// stacked mobile menu the parent link toggles the submenu instead of navigating
// (the submenu's own first item still leads to the Insights page).
const isStackedNav = () => window.matchMedia('(max-width:1240px)').matches;
function closeSub(li) {
  li.classList.remove('open');
  li.querySelector('.sub-toggle').setAttribute('aria-expanded', 'false');
}
document.querySelectorAll('.nav-links .has-sub').forEach(li => {
  const sub = li.querySelector('.sub-toggle');
  sub.addEventListener('click', e => {
    if (!isStackedNav()) return;
    e.preventDefault();
    const open = !li.classList.contains('open');
    li.classList.toggle('open', open);
    sub.setAttribute('aria-expanded', open);
  });
});
window.addEventListener('resize', () => {
  if (!isStackedNav()) document.querySelectorAll('.nav-links .has-sub.open').forEach(li => closeSub(li));
});

// FAQ accordions (shared .faq-* component)
document.querySelectorAll('.faq-list').forEach(list => {
  list.addEventListener('click', e => {
    const q = e.target.closest('.faq-q');
    if (!q) return;
    const item = q.closest('.faq-item');
    const open = !item.classList.contains('open');
    item.classList.toggle('open', open);
    q.setAttribute('aria-expanded', open);
  });
});

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Contact forms: send enquiries to lalliebrar@gmail.com via FormSubmit (formsubmit.co)
document.querySelectorAll('.ajax-form').forEach(form => {
  let msg = form.querySelector('.form-msg');
  if (!msg) { msg = document.createElement('div'); msg.className = 'full form-msg'; msg.setAttribute('role', 'status'); form.appendChild(msg); }
  const btn = form.querySelector('[type="submit"]');
  // FormSubmit extras: reply straight to the sender, no captcha page, and note which page the lead came from
  const hidden = (name, value) => { let el = form.querySelector(`input[name="${name}"]`); if (!el) { el = document.createElement('input'); el.type = 'hidden'; el.name = name; form.appendChild(el); } el.value = value; };
  hidden('_captcha', 'false');
  hidden('page', location.href.split('?')[0]);
  const emailField = form.querySelector('input[type="email"]');
  if (emailField) { const setReply = () => hidden('_replyto', emailField.value.trim()); emailField.addEventListener('input', setReply); setReply(); }
  const sendLabel = btn.textContent;
  const showMsg = (text, ok) => {
    msg.textContent = text;
    msg.style.background = ok ? 'var(--sage)' : '#f6dcd6';
    msg.style.display = 'block';
  };
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    btn.disabled = true; btn.textContent = 'Sending...';
    msg.style.display = 'none';
    try {
      const res = await fetch('https://formsubmit.co/ajax/lalliebrar@gmail.com', {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || String(data.success) === 'false') throw new Error(data.message || 'Send failed');
      showMsg('Thank you! Your message has been sent. Lallie will be in touch soon.', true);
      form.reset();
    } catch (err) {
      showMsg('Sorry, your message could not be sent. Please email lalliebrar@gmail.com directly.', false);
    } finally {
      btn.disabled = false; btn.textContent = sendLabel;
    }
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

// `scroll-behavior: smooth` can silently cancel the browser's native on-load
// scroll-to-anchor (e.g. arriving from another page via a #contact link),
// leaving the page stuck at the top. Force it once everything has loaded.
if (location.hash) {
  const target = document.querySelector(location.hash);
  if (target) {
    const jump = () => target.scrollIntoView({ block: 'start', behavior: 'instant' });
    if (document.readyState === 'complete') jump();
    else window.addEventListener('load', jump);
    // Late-loading images (lazy-loaded, or slow external listing photos) can
    // still shift the layout after `load` fires — settle once more shortly after.
    window.addEventListener('load', () => setTimeout(jump, 400));
  }
}

// Same-page anchor links (nav "Contact", footer CTAs, etc.): scroll manually
// instead of relying on the native hash-jump, which can silently no-op when
// combined with `scroll-behavior: smooth` (seen with plain `location.hash`
// assignments; a real click usually works, but this makes it reliable either way).
document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.pushState(null, '', '#' + id);
  });
});

// ---- Blog: reading progress bar ----
const bpBar = document.querySelector('.bp-progress span');
if (bpBar) {
  const article = document.querySelector('.bp-body');
  const update = () => {
    const r = article.getBoundingClientRect();
    const total = r.height - window.innerHeight;
    const done = total > 0 ? Math.min(1, Math.max(0, -r.top / total)) : (r.top < 0 ? 1 : 0);
    bpBar.style.transform = `scaleX(${done})`;
  };
  update();
  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
}

// ---- Blog: copy link ----
document.querySelectorAll('.bp-copy').forEach(btn => {
  btn.addEventListener('click', async () => {
    const url = btn.dataset.url || location.href;
    const label = btn.textContent;
    try {
      await navigator.clipboard.writeText(url);
      btn.textContent = 'Link copied';
    } catch {
      // clipboard blocked (insecure context, or permission denied)
      btn.textContent = 'Press Ctrl+C';
      const s = getSelection(); const r = document.createRange();
      r.selectNodeContents(btn); s.removeAllRanges(); s.addRange(r);
    }
    setTimeout(() => { btn.textContent = label; }, 2200);
  });
});

// ---- Blog index: category filter ----
const blChips = document.querySelectorAll('.bl-chip');
if (blChips.length) {
  const cards = [...document.querySelectorAll('.bl-card')];
  const empty = document.querySelector('.bl-empty');
  blChips.forEach(chip => chip.addEventListener('click', () => {
    const want = chip.dataset.filter;
    blChips.forEach(c => c.classList.toggle('is-on', c === chip));
    let shown = 0;
    cards.forEach(card => {
      const match = want === 'all' || card.dataset.cat === want;
      card.hidden = !match;
      if (match) shown++;
    });
    if (empty) empty.hidden = shown > 0;
  }));
}

// ---- Seller's guide: TikTok reel arrows ----
document.querySelectorAll('.sg-reel-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const track = btn.closest('.sg-video').querySelector('.sg-reel');
    const item = track.querySelector('.sg-reel-item');
    const step = item ? item.getBoundingClientRect().width + 22 : 340;
    track.scrollBy({ left: step * Number(btn.dataset.dir), behavior: 'smooth' });
  });
});

// ---- Seller's guide: native video reel (one playing at a time) ----
const sgPlayers = document.querySelectorAll('.sg-player');
if (sgPlayers.length) {
  const all = [...sgPlayers].map(p => p.querySelector('video'));
  sgPlayers.forEach(p => {
    const v = p.querySelector('video'), btn = p.querySelector('.sg-play');
    const play = () => { all.forEach(o => { if (o !== v && !o.paused) o.pause(); }); v.play(); };
    btn.addEventListener('click', play);
    v.addEventListener('play',  () => p.classList.add('is-playing'));
    v.addEventListener('pause', () => p.classList.remove('is-playing'));
    v.addEventListener('ended', () => { p.classList.remove('is-playing'); v.currentTime = 0; });
  });
}

// ---- Seller's guide: highlight the sub-nav item for the section in view ----
const sgNav = document.querySelector('.sg-subnav');
if (sgNav && 'IntersectionObserver' in window) {
  const links = [...sgNav.querySelectorAll('a[href^="#"]')];
  const byId = Object.fromEntries(links.map(a => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { links.forEach(a => a.classList.remove('is-on')); byId[e.target.id]?.classList.add('is-on'); } });
  }, { rootMargin: '-45% 0px -50% 0px' });
  Object.keys(byId).forEach(id => { const el = document.getElementById(id); if (el) io.observe(el); });
}

// ---- Hero background video: retry autoplay, and only run while on screen ----
const heroVid = document.querySelector('.sp-hero-video');
if (heroVid && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const tryPlay = () => { const p = heroVid.play(); if (p && p.catch) p.catch(() => {}); };
  tryPlay();
  document.addEventListener('visibilitychange', () => { if (!document.hidden) tryPlay(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { e.isIntersecting ? tryPlay() : heroVid.pause(); }, { threshold: 0.05 }).observe(heroVid);
  }
}
