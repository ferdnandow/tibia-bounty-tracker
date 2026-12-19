/* Shared header/footer, language switch (pt, en, es, pl) and the supporters list. */
const LANGS = { pt: 'Português', en: 'English', es: 'Español', pl: 'Polski' };
const DICT = {
  pt: {
    nav_bounty: 'Bounty Tracker', nav_support: 'Apoiar', nav_about: 'Sobre', lang_label: 'Idioma',
    footer_1: 'Tibia é um jogo da <a href="https://www.cipsoft.com" target="_blank" rel="noopener">CipSoft GmbH</a>. Todo o conteúdo e as imagens do jogo vêm do <a href="https://www.tibia.com" target="_blank" rel="noopener">Tibia</a> e são protegidos por direitos autorais da CipSoft.',
    footer_2: 'Site feito por fã, não é oficial e é gratuito. Dados de criaturas: <a href="https://tibia.fandom.com" target="_blank" rel="noopener">TibiaWiki</a> (CC BY-SA).',
    sup_title: 'Apoiadores', sup_empty: 'Ainda não há apoiadores. O site é grátis; se quiser ajudar, veja como.', sup_go: 'Ver como apoiar →'
  },
  en: {
    nav_bounty: 'Bounty Tracker', nav_support: 'Support', nav_about: 'About', lang_label: 'Language',
    footer_1: 'Tibia is a game by <a href="https://www.cipsoft.com" target="_blank" rel="noopener">CipSoft GmbH</a>. All game content and graphics come from <a href="https://www.tibia.com" target="_blank" rel="noopener">Tibia</a> and are copyrighted by CipSoft.',
    footer_2: 'Fan-made, unofficial and free. Creature data: <a href="https://tibia.fandom.com" target="_blank" rel="noopener">TibiaWiki</a> (CC BY-SA).',
    sup_title: 'Supporters', sup_empty: 'No supporters yet. The site is free; if you want to help, see how.', sup_go: 'See how to support →'
  },
  es: {
    nav_bounty: 'Bounty Tracker', nav_support: 'Apoyar', nav_about: 'Acerca de', lang_label: 'Idioma',
    footer_1: 'Tibia es un juego de <a href="https://www.cipsoft.com" target="_blank" rel="noopener">CipSoft GmbH</a>. Todo el contenido y los gráficos del juego vienen de <a href="https://www.tibia.com" target="_blank" rel="noopener">Tibia</a> y tienen copyright de CipSoft.',
    footer_2: 'Sitio hecho por fans, no oficial y gratuito. Datos de criaturas: <a href="https://tibia.fandom.com" target="_blank" rel="noopener">TibiaWiki</a> (CC BY-SA).',
    sup_title: 'Colaboradores', sup_empty: 'Todavía no hay colaboradores. El sitio es gratis; si quieres ayudar, mira cómo.', sup_go: 'Ver cómo apoyar →'
  },
  pl: {
    nav_bounty: 'Bounty Tracker', nav_support: 'Wesprzyj', nav_about: 'O stronie', lang_label: 'Język',
    footer_1: 'Tibia to gra firmy <a href="https://www.cipsoft.com" target="_blank" rel="noopener">CipSoft GmbH</a>. Cała zawartość i grafika z gry pochodzą z <a href="https://www.tibia.com" target="_blank" rel="noopener">Tibii</a> i są chronione prawami autorskimi CipSoft.',
    footer_2: 'Strona fanowska, nieoficjalna i darmowa. Dane o potworach: <a href="https://tibia.fandom.com" target="_blank" rel="noopener">TibiaWiki</a> (CC BY-SA).',
    sup_title: 'Wspierający', sup_empty: 'Nikt jeszcze nie wsparł strony. Strona jest darmowa; jeśli chcesz pomóc, zobacz jak.', sup_go: 'Zobacz, jak wesprzeć →'
  }
};
function getLang() {
  try { const l = localStorage.getItem('lang'); if (DICT[l]) return l; } catch (e) {}
  const n = (navigator.language || 'en').toLowerCase().slice(0, 2);
  return DICT[n] ? n : 'en';
}
let LANG = getLang();
const T = k => (DICT[LANG] && DICT[LANG][k]) || DICT.en[k];
function applyI18n() {
  document.documentElement.lang = { pt: 'pt-BR', en: 'en', es: 'es', pl: 'pl' }[LANG];
  document.querySelectorAll('[data-i18n]').forEach(el => { el.innerHTML = T(el.dataset.i18n); });
  const has = new Set([...document.querySelectorAll('[data-lang]')].map(el => el.dataset.lang));
  const show = has.has(LANG) ? LANG : 'en';
  document.querySelectorAll('[data-lang]').forEach(el => { el.hidden = el.dataset.lang !== show; });
  const sel = document.getElementById('langSel');
  if (sel) { sel.value = LANG; sel.setAttribute('aria-label', T('lang_label')); }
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
    <select class="lang" id="langSel">${Object.entries(LANGS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></div>`;
  document.body.prepend(top);
  const ft = document.createElement('footer');
  ft.className = 'site';
  ft.innerHTML = '<div class="in"><span data-i18n="footer_1"></span><span data-i18n="footer_2"></span></div>';
  document.body.append(ft);
  document.getElementById('langSel').onchange = e => {
    LANG = e.target.value;
    try { localStorage.setItem('lang', LANG); } catch (err) {}
    applyI18n();
    document.dispatchEvent(new Event('langchange'));
  };
  applyI18n();
}

/* supporters: data/donors.json -> {donors:[{character, coins, date}]} */
let DONORS = null;
const escS = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const numLoc = n => n.toLocaleString({ pt: 'pt-BR', en: 'en-US', es: 'es-ES', pl: 'pl-PL' }[LANG] || 'en-US');
function rankedDonors() {
  const tot = {};
  (DONORS || []).forEach(d => { if (d && d.character) tot[d.character] = (tot[d.character] || 0) + (+d.coins || 0); });
  return Object.entries(tot).sort((a, b) => b[1] - a[1]);
}
function renderSupStrip() {
  const el = document.getElementById('sup');
  if (!el || DONORS === null) return;
  const list = rankedDonors().slice(0, 10);
  el.innerHTML = `<span class="t">${T('sup_title')}</span>` + (list.length
    ? `<ol>${list.map(([n, c], i) => `<li><span class="medal${i < 3 ? ' m' + (i + 1) : ''}">${i + 1}</span>${escS(n)} <b>${numLoc(c)} TC</b></li>`).join('')}</ol>`
    : `<span class="empty">${T('sup_empty')}</span>`) + `<a class="go" href="apoiar.html">${T('sup_go')}</a>`;
}
function loadSupporters(cb) {
  fetch('data/donors.json', { cache: 'no-cache' }).then(r => r.json()).then(j => { DONORS = j.donors || []; })
    .catch(() => { DONORS = []; }).finally(() => { renderSupStrip(); if (cb) cb(); });
}
document.addEventListener('langchange', renderSupStrip);

/* site settings: data/site.json -> {tibiaCharacter, pixKey, creatorName, contactEmail} */
function loadConfig(cb) { fetch('data/site.json', { cache: 'no-cache' }).then(r => r.json()).catch(() => ({})).then(c => cb(c || {})); }
