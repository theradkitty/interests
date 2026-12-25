// Edit this list to change categories and hobbies.
const SITE = "Max's Thoughts";
const categories = { 'category-1': '[Interest 1]', 'category-2': '[Interest 2]', 'category-3': '[Interest 3]' };
const hobbies = [];
[7, 2, 1].forEach((count, c) => {
  for (let i = 0; i < count; i++) {
    const n = hobbies.length + 1;
    hobbies.push({ file: `hobby-${n}.html`, category: `category-${c + 1}`, title: `[Hobby ${n} name]`, image: 'images/placeholder.svg', alt: 'Image placeholder', keywords: '' });
  }
});

const $ = s => document.querySelector(s);
const inCat = c => hobbies.filter(h => h.category === c);
const pic = h => `<img src="${h.image}" alt="${h.alt}">`;
const card = h => `<a class="card" href="${h.file}">${pic(h)}<span class="label">${categories[h.category]}</span><span class="title">${h.title}</span></a>`;
const thumb = h => `<a class="thumb" href="${h.file}">${pic(h)}<strong>${h.title}</strong></a>`;

const nav = Object.entries(categories).map(([k, v]) => [k + '.html', v]).concat([['about.html', 'About']]);
const here = location.pathname.split('/').pop() || 'index.html';
$('header').innerHTML = `<div class="wrap bar"><a class="logo" href="index.html">${SITE}</a>
<button id="menu" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main">${nav.map(([f, t]) => `<a href="${f}"${f === here ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
<button id="find" aria-label="Search" aria-expanded="false" aria-controls="search"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/></svg></button></div>
<div id="search" class="wrap" hidden><label for="q">Search hobbies</label><input id="q" type="search" autocomplete="off"><ul id="results" aria-live="polite"></ul></div>`;

$('#menu').onclick = e => e.currentTarget.setAttribute('aria-expanded', $('#nav').classList.toggle('open'));
const toggleSearch = open => {
  $('#search').hidden = !open;
  $('#find').setAttribute('aria-expanded', open);
  (open ? $('#q') : $('#find')).focus();
};
$('#find').onclick = () => toggleSearch($('#search').hidden);
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#search').hidden) toggleSearch(false); });
$('#q').oninput = e => {
  const q = e.target.value.trim().toLowerCase();
  const found = hobbies.filter(h => `${h.title} ${h.keywords} ${categories[h.category]}`.toLowerCase().includes(q));
  $('#results').innerHTML = !q ? '' : found.map(h => `<li><a href="${h.file}">${h.title}</a></li>`).join('') || '<li>No matches. Try another word.</li>';
};
// Two thresholds stop the header flickering as its height changes.
const shrink = () => {
  if (scrollY > 150) $('header').classList.add('slim');
  else if (scrollY < 10) $('header').classList.remove('slim');
};
addEventListener('scroll', shrink, { passive: true });
shrink();

const home = $('#home');
if (home) home.innerHTML = Object.entries(categories).map(([key, name]) => {
  const [first, ...rest] = inCat(key);
  if (!first) return '';
  const side = rest.slice(0, 3), grid = rest.slice(3);
  return `<section><div class="band"><div class="wrap"><h2><a href="${key}.html">${name} <span aria-hidden="true">→</span></a></h2>
<div class="lead${side.length ? '' : ' solo'}">${side.length ? `<div>${side.map(thumb).join('')}</div>` : ''}<a class="feature" href="${first.file}">${pic(first)}<span class="title">${first.title}</span></a></div></div></div>
${grid.length ? `<div class="wrap grid">${grid.map(card).join('')}</div>` : ''}</section>`;
}).join('');

const list = $('[data-category]');
if (list) list.innerHTML = inCat(list.dataset.category).map(card).join('');

const related = $('#related');
if (related) {
  const me = hobbies.find(h => h.file === here);
  const others = me ? inCat(me.category).filter(h => h !== me) : [];
  const picks = (others.length ? others : hobbies.filter(h => h !== me)).slice(0, 3);
  related.innerHTML = `<h2>Related hobbies</h2><div class="grid">${picks.map(card).join('')}</div>`;
}
