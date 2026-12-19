/* Shared header/footer, PT/EN switch for site pages, and the supporters list. */
const DICT = {
  pt: {
    nav_bounty: 'Bounty Tracker', nav_support: 'Apoiar', nav_about: 'Sobre',
    lang_btn: 'EN', lang_label: 'Switch to English',
    footer_1: 'Tibia é um jogo da <a href="https://www.cipsoft.com" target="_blank" rel="noopener">CipSoft GmbH</a>. Todo o conteúdo e as imagens do jogo vêm do <a href="https://www.tibia.com" target="_blank" rel="noopener">Tibia</a> e são protegidos por direitos autorais da CipSoft.',
    footer_2: 'Site feito por fã, não é oficial e é gratuito. Dados de criaturas: <a href="https://tibia.fandom.com" target="_blank" rel="noopener">TibiaWiki</a> (CC BY-SA).',
    sup_title: 'Apoiadores', sup_empty: 'Ainda não há apoiadores. O site é grátis; se quiser ajudar, veja como.', sup_go: 'Apoiar →'
  },
  en: {
    nav_bounty: 'Bounty Tracker', nav_support: 'Support', nav_about: 'About',
    lang_btn: 'PT', lang_label: 'Mudar para português',
    footer_1: 'Tibia is a game by <a href="https://www.cipsoft.com" target="_blank" rel="noopener">CipSoft GmbH</a>. All game content and graphics come from <a href="https://www.tibia.com" target="_blank" rel="noopener">Tibia</a> and are copyrighted by CipSoft.',
    footer_2: 'Fan-made, unofficial and free. Creature data: <a href="https://tibia.fandom.com" target="_blank" rel="noopener">TibiaWiki</a> (CC BY-SA).',
    sup_title: 'Supporters', sup_empty: 'No supporters yet. The site is free; if you want to help, see how.', sup_go: 'Support →'
  }
};
function getLang() {
  try { const l = localStorage.getItem('lang'); if (l === 'pt' || l === 'en') return l; } catch (e) {}
  return (navigator.language || 'pt').toLowerCase().startsWith('pt') ? 'pt' : 'en';
}
let LANG = getLang();
const T = k => DICT[LANG][k];
function applyI18n() {
  document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = T(el.dataset.i18n); });
  document.querySelectorAll('[data-lang]').forEach(el => { el.hidden = el.dataset.lang !== LANG; });
  const b = document.getElementById('langBtn');
  if (b) { b.textContent = T('lang_btn'); b.setAttribute('aria-label', T('lang_label')); }
}
function shell(active) {
  const top = document.createElement('header');
  top.className = 'top';
  top.innerHTML = `<div class="in">
    <a class="brand" href="index.html"><img src="img/c/fury.webp" alt="">Tibia <span>Bounty Tracker</span></a>
    <nav aria-label="Main">
      <a href="index.html" data-i18n="nav_bounty"${active === 'bounty' ? ' aria-current="page"' : ''}></a>
      <a href="apoiar.html" class="support" data-i18n="nav_support"${active === 'support' ? ' aria-current="page"' : ''}></a>
      <a href="sobre.html" data-i18n="nav_about"${active === 'about' ? ' aria-current="page"' : ''}></a>
    </nav>
    <button type="button" class="lang" id="langBtn"></button></div>`;
  document.body.prepend(top);
  const ft = document.createElement('footer');
  ft.className = 'site';
  ft.innerHTML = '<div class="in"><span data-i18n="footer_1"></span><span data-i18n="footer_2"></span></div>';
  document.body.append(ft);
  document.getElementById('langBtn').onclick = () => {
    LANG = LANG === 'pt' ? 'en' : 'pt';
    try { localStorage.setItem('lang', LANG); } catch (e) {}
    applyI18n();
    document.dispatchEvent(new Event('langchange'));
  };
  applyI18n();
}

/* supporters: data/donors.json -> {donors:[{character, coins, date}]} */
let DONORS = null;
const escS = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function rankedDonors() {
  const tot = {};
  (DONORS || []).forEach(d => { if (d && d.character) tot[d.character] = (tot[d.character] || 0) + (+d.coins || 0); });
  return Object.entries(tot).sort((a, b) => b[1] - a[1]);
}
function renderSupStrip() {
  const el = document.getElementById('sup');
  if (!el || DONORS === null) return;
  const list = rankedDonors().slice(0, 10);
  const nf = n => n.toLocaleString(LANG === 'pt' ? 'pt-BR' : 'en-US');
  el.innerHTML = `<span class="t">${T('sup_title')}</span>` + (list.length
    ? `<ol>${list.map(([n, c], i) => `<li><span class="medal${i < 3 ? ' m' + (i + 1) : ''}">${i + 1}</span>${escS(n)} <b>${nf(c)} TC</b></li>`).join('')}</ol>`
    : `<span class="empty">${T('sup_empty')}</span>`) + `<a class="go" href="apoiar.html">${T('sup_go')}</a>`;
}
function loadSupporters(cb) {
  fetch('data/donors.json', { cache: 'no-cache' }).then(r => r.json()).then(j => { DONORS = j.donors || []; })
    .catch(() => { DONORS = []; }).finally(() => { renderSupStrip(); if (cb) cb(); });
}
document.addEventListener('langchange', renderSupStrip);

/* site settings: data/site.json -> {tibiaCharacter, pixKey, creatorName, contactEmail} */
function loadConfig(cb){fetch('data/site.json',{cache:'no-cache'}).then(r=>r.json()).catch(()=>({})).then(c=>cb(c||{}))}
