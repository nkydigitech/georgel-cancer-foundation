const one = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));

function openLightbox(src, title, desc) {
  const dialog = one('dialog');
  dialog.querySelector('img').src = src;
  dialog.querySelector('img').alt = title;
  dialog.querySelector('h2').textContent = title;
  dialog.querySelector('p').textContent = desc;
  dialog.showModal();
}

function init() {
  const toggle = one('.toggle');
  function menu(state) {
    one('nav').classList.toggle('open', state);
    toggle.setAttribute('aria-expanded', String(state));
  }
  toggle.onclick = () => menu(!one('nav').classList.contains('open'));
  one('nav').onclick = () => menu(false);
  document.onkeydown = e => {
    if (e.key === 'Escape' && one('nav.open')) {
      menu(false);
      toggle.focus();
    }
  };
  const photos = all('.portraits img');
  let current = 0;
  all('.switch button').forEach((btn, i) => btn.onclick = () => {
    current = (current + (i ? 1 : -1) + photos.length) % photos.length;
    photos.forEach((photo, n) => photo.hidden = n !== current);
    one('.switch span').textContent = '0' + (current + 1) + ' / 0' + photos.length;
  });
  one('dialog button').onclick = () => one('dialog').close();
  one('dialog').onclick = e => { if (e.target === one('dialog')) one('dialog').close(); };
  all('[onclick^="openLightbox"]').forEach(item => {
    item.tabIndex = 0;
    item.setAttribute('role','button');
    item.onkeydown = e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); item.click(); }
    };
  });
  if (one('.copy-btn')) one('.copy-btn').onclick = async e => {
    const btn = e.currentTarget;
    try {
      await navigator.clipboard.writeText(one('.bank-acct').textContent.trim());
      btn.textContent = 'Copied!';
    } catch { btn.textContent = 'Select the number to copy'; }
    setTimeout(() => btn.textContent = 'Copy', 3000);
  };
  const cards = all('.gallery-card');
  if (!cards.length) return;
  const tabs = all('.filter-tab');
  let filter = tabs.find(t => location.hash.endsWith('#' + t.dataset.filter))?.dataset.filter || 'all';
  let page = 0;
  function show() {
    const subset = cards.filter(c => filter === 'all' || c.dataset.cat === filter);
    cards.forEach(c => c.hidden = true);
    subset.slice(page*9, page*9+9).forEach(c => c.hidden = false);
    tabs.forEach(t => {
      const selected = t.dataset.filter === filter;
      t.classList.toggle('active', selected);
      t.setAttribute('aria-pressed', String(selected));
    });
    one('#back').disabled = page === 0;
    one('#forward').disabled = (page+1)*9 >= subset.length;
    one('.pager span').textContent = (page*9+1)+'–'+Math.min(page*9+9,subset.length)+' of '+subset.length;
  }
  tabs.forEach(t => t.onclick = () => {filter = t.dataset.filter; page = 0; show();});
  all('.pager button').forEach(btn => btn.onclick = () => {
    page += btn.id === 'forward' ? 1 : -1;
    show();
    one('.filter-tab.active').focus({preventScroll:true});
    one('.filter-tabs').scrollIntoView({block:'start'});
  });
  show();
}
init();

// Keep links to the sections of the original single-page site working.
const oldSections = {
  'about':'about', 'mission':'about', 'trustees':'about', 'mandate':'about',
  'objectives':'programmes', 'activities':'gallery', 'pink-october':'news',
  'contact':'contact', 'bank-details':'donate', 'donate':'donate'
};
const previous = location.hash.slice(1);
if (one('#home') && Object.hasOwn(oldSections, previous)) {
  location.replace(oldSections[previous] + '.html#' + previous);
}
