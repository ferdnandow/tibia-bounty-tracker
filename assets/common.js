/* Shared header/footer, language switch (pt, en, es, pl) and the supporters list. */
/* Archived for now: Support page, supporters ranking and every donation text. Set to true to bring it all back. */
const DONATIONS_ON = false;
const LANGS = { pt: 'Português', en: 'English', es: 'Español', pl: 'Polski' };
const DICT = {
  pt: {
    nav_account: 'Minha conta', footer_3: '<a href="privacidade.html">Política de privacidade</a>', nav_login: 'Entrar', boost_c: 'Criatura boostada', boost_b: 'Boss boostado', rashid: 'Rashid hoje', nav_track: 'Tracker', nav_chart: 'Gráfico', nav_new: 'Nova task', nav_main: 'Menu principal', nav_bounty: 'Bounty Tracker', nav_support: 'Apoiar', nav_about: 'Sobre', nav_help: 'Como usar', nav_guide: 'Guia', lang_label: 'Idioma', theme_dark: 'Mudar para tema escuro', theme_light: 'Mudar para tema claro',
    footer_1: 'Tibia é um jogo da <a href="https://www.cipsoft.com" target="_blank" rel="noopener">CipSoft GmbH</a>. Todo o conteúdo e as imagens do jogo vêm do <a href="https://www.tibia.com" target="_blank" rel="noopener">Tibia</a> e são protegidos por direitos autorais da CipSoft.',
    footer_2: 'Site feito por fã, não é oficial e é gratuito. Dados de criaturas: <a href="https://tibia.fandom.com" target="_blank" rel="noopener">TibiaWiki</a> (CC BY-SA).',
    sup_title: 'Apoiadores', sup_empty: 'Ainda não há apoiadores. O site é grátis; se quiser ajudar, veja como.', sup_go: 'Ver como apoiar →'
  },
  en: {
    nav_account: 'My account', footer_3: '<a href="privacidade.html">Privacy policy</a>', nav_login: 'Sign in', boost_c: 'Boosted creature', boost_b: 'Boosted boss', rashid: 'Rashid today', nav_track: 'Tracker', nav_chart: 'Chart', nav_new: 'New task', nav_main: 'Main menu', nav_bounty: 'Bounty Tracker', nav_support: 'Support', nav_about: 'About', nav_help: 'How to use', nav_guide: 'Guide', lang_label: 'Language', theme_dark: 'Switch to dark theme', theme_light: 'Switch to light theme',
    footer_1: 'Tibia is a game by <a href="https://www.cipsoft.com" target="_blank" rel="noopener">CipSoft GmbH</a>. All game content and graphics come from <a href="https://www.tibia.com" target="_blank" rel="noopener">Tibia</a> and are copyrighted by CipSoft.',
    footer_2: 'Fan-made, unofficial and free. Creature data: <a href="https://tibia.fandom.com" target="_blank" rel="noopener">TibiaWiki</a> (CC BY-SA).',
    sup_title: 'Supporters', sup_empty: 'No supporters yet. The site is free; if you want to help, see how.', sup_go: 'See how to support →'
  },
  es: {
    nav_account: 'Mi cuenta', footer_3: '<a href="privacidade.html">Política de privacidad</a>', nav_login: 'Iniciar sesión', boost_c: 'Criatura boosteada', boost_b: 'Boss boosteado', rashid: 'Rashid hoy', nav_track: 'Tracker', nav_chart: 'Gráfico', nav_new: 'Nueva task', nav_main: 'Menú principal', nav_bounty: 'Bounty Tracker', nav_support: 'Apoyar', nav_about: 'Acerca de', nav_help: 'Cómo usar', nav_guide: 'Guía', lang_label: 'Idioma', theme_dark: 'Cambiar a tema oscuro', theme_light: 'Cambiar a tema claro',
    footer_1: 'Tibia es un juego de <a href="https://www.cipsoft.com" target="_blank" rel="noopener">CipSoft GmbH</a>. Todo el contenido y los gráficos del juego vienen de <a href="https://www.tibia.com" target="_blank" rel="noopener">Tibia</a> y tienen copyright de CipSoft.',
    footer_2: 'Sitio hecho por fans, no oficial y gratuito. Datos de criaturas: <a href="https://tibia.fandom.com" target="_blank" rel="noopener">TibiaWiki</a> (CC BY-SA).',
    sup_title: 'Colaboradores', sup_empty: 'Todavía no hay colaboradores. El sitio es gratis; si quieres ayudar, mira cómo.', sup_go: 'Ver cómo apoyar →'
  },
  pl: {
    nav_account: 'Moje konto', footer_3: '<a href="privacidade.html">Polityka prywatności</a>', nav_login: 'Zaloguj się', boost_c: 'Boostowany potwór', boost_b: 'Boostowany boss', rashid: 'Rashid dziś', nav_track: 'Tracker', nav_chart: 'Wykres', nav_new: 'Nowy task', nav_main: 'Menu główne', nav_bounty: 'Bounty Tracker', nav_support: 'Wesprzyj', nav_about: 'O stronie', nav_help: 'Jak używać', nav_guide: 'Poradnik', lang_label: 'Język', theme_dark: 'Przełącz na ciemny motyw', theme_light: 'Przełącz na jasny motyw',
    footer_1: 'Tibia to gra firmy <a href="https://www.cipsoft.com" target="_blank" rel="noopener">CipSoft GmbH</a>. Cała zawartość i grafika z gry pochodzą z <a href="https://www.tibia.com" target="_blank" rel="noopener">Tibii</a> i są chronione prawami autorskimi CipSoft.',
    footer_2: 'Strona fanowska, nieoficjalna i darmowa. Dane o potworach: <a href="https://tibia.fandom.com" target="_blank" rel="noopener">TibiaWiki</a> (CC BY-SA).',
    sup_title: 'Wspierający', sup_empty: 'Nikt jeszcze nie wsparł strony. Strona jest darmowa; jeśli chcesz pomóc, zobacz jak.', sup_go: 'Zobacz, jak wesprzeć →'
  }
};
/* theme: saved choice wins, otherwise the system setting */
function getTheme(){try{const t=localStorage.getItem('theme');if(t==='light'||t==='dark')return t}catch(e){}return ''}
(function(){const t=getTheme();if(t)document.documentElement.dataset.theme=t})();
function isDark(){const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches}
const ICON_SUN='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></g></svg>';
const ICON_MOON='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" fill="currentColor"/></svg>';
const FLAGS={
 pt:'<svg viewBox="0 0 20 14" width="22" height="15" aria-hidden="true"><rect width="20" height="14" fill="#009c3b"/><path d="M10 1.6 18.4 7 10 12.4 1.6 7z" fill="#ffdf00"/><circle cx="10" cy="7" r="3" fill="#002776"/></svg>',
 en:'<svg viewBox="0 0 20 14" width="22" height="15" aria-hidden="true"><rect width="20" height="14" fill="#012169"/><path d="M0 0 20 14M20 0 0 14" stroke="#fff" stroke-width="2.8"/><path d="M0 0 20 14M20 0 0 14" stroke="#c8102e" stroke-width="1.1"/><path d="M10 0v14M0 7h20" stroke="#fff" stroke-width="4"/><path d="M10 0v14M0 7h20" stroke="#c8102e" stroke-width="2.2"/></svg>',
 es:'<svg viewBox="0 0 20 14" width="22" height="15" aria-hidden="true"><rect width="20" height="14" fill="#aa151b"/><rect y="3.5" width="20" height="7" fill="#f1bf00"/></svg>',
 pl:'<svg viewBox="0 0 20 14" width="22" height="15" aria-hidden="true"><rect width="20" height="14" fill="#dc143c"/><rect width="20" height="7" fill="#fff"/><rect width="20" height="14" fill="none" stroke="#0002" stroke-width=".6"/></svg>'};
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
  const lb = document.getElementById('langBtn');
  if (lb) { lb.innerHTML = FLAGS[LANG] + `<span>${LANG.toUpperCase()}</span><svg viewBox="0 0 10 6" width="10" height="6" aria-hidden="true"><path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`; lb.setAttribute('aria-label', T('lang_label') + ': ' + LANGS[LANG]);
    document.querySelectorAll('[data-setlang]').forEach(b => b.setAttribute('aria-current', String(b.dataset.setlang === LANG))); }
  const lg = document.querySelector('.loginbtn');
  if (lg) lg.setAttribute('aria-label', T('nav_login'));
  const rl = document.querySelector('.dn-rail');
  if (rl) rl.setAttribute('aria-label', T('nav_main'));
  renderBoost();
  const tb = document.getElementById('themeBtn');
  if (tb) { const d = isDark(); tb.innerHTML = d ? ICON_SUN : ICON_MOON; tb.setAttribute('aria-label', T(d ? 'theme_light' : 'theme_dark')); tb.title = T(d ? 'theme_light' : 'theme_dark'); }
}
const RAIL_IC = {
  track: '<path d="M8 6h12M8 12h12M8 18h12"/><path d="M4 6h.01M4 12h.01M4 18h.01" stroke-width="3"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.6 2.6 0 0 1 5 .9c0 1.8-2.5 2.3-2.5 3.9M12 17h.01"/>',
  add: '<path d="M12 5v14M5 12h14"/>',
  heart: '<path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M9 7h6M9 11h6"/>'
};
const railIcon = k => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${RAIL_IC[k]}</svg>`;
function shell(active) {
  document.querySelectorAll('[data-donate]').forEach(el => { el.hidden = !DONATIONS_ON; });
  const item = (href, ic, key, on, extra = '') => `<a class="dn-link${extra}" href="${href}"${on ? ' aria-current="page"' : ''}>${railIcon(ic)}<span data-i18n="${key}"></span></a>`;
  const rail = document.createElement('nav');
  rail.className = 'dn-rail';
  rail.innerHTML = `<a class="dn-logo" href="index.html"><img src="img/c/fury.webp" alt="Tibia Bounty Tracker" width="32" height="32"></a>
    ${item('index.html', 'track', 'nav_track', active === 'bounty')}
    ${item('index.html#chart', 'chart', 'nav_chart', false, ' dn-chart')}
    ${item('como-usar.html', 'help', 'nav_help', active === 'help')}
    ${item('guia.html', 'book', 'nav_guide', active === 'guide', ' dn-guide')}
    <span class="dn-div" aria-hidden="true"></span>
    ${item('index.html#new', 'add', 'nav_new', false, ' dn-action')}
    <span class="dn-div" aria-hidden="true"></span>
    ${DONATIONS_ON ? item('apoiar.html', 'heart', 'nav_support', active === 'support') : ''}
    ${item('sobre.html', 'info', 'nav_about', active === 'about')}`;
  const top = document.createElement('header');
  top.className = 'dn-top';
  top.innerHTML = `<a class="dn-brand" href="index.html"><img src="img/c/fury.webp" alt="" width="28" height="28">Tibia <b>Bounty Tracker</b></a>
    <div class="dn-boost" id="dnBoost" hidden></div>
    <div class="tools">
      <a class="iconbtn loginbtn" href="entrar.html"${active === 'login' ? ' aria-current="page"' : ''}><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg><span data-i18n="nav_login"></span></a>
      <button type="button" class="iconbtn" id="themeBtn"></button>
      <div class="langpick">
        <button type="button" class="iconbtn langbtn" id="langBtn" aria-haspopup="true" aria-expanded="false" aria-controls="langMenu"></button>
        <div class="langmenu" id="langMenu" hidden>${Object.entries(LANGS).map(([k, v]) => `<button type="button" data-setlang="${k}" lang="${k}">${FLAGS[k]}<span>${v}</span></button>`).join('')}</div>
      </div>
    </div>`;
  const skip = document.querySelector('.skip');
  if (skip) skip.after(rail, top); else document.body.prepend(rail, top);
  document.body.classList.add('dn');
  const newBtn = rail.querySelector('.dn-action');
  newBtn.onclick = e => { const add = document.getElementById('add'); if (!add) return; e.preventDefault();
    const t = document.getElementById('tracker'); if (t) t.scrollIntoView({ behavior: 'smooth' }); add.click(); };
  const ft = document.createElement('footer');
  ft.className = 'site';
  ft.innerHTML = '<div class="in"><span data-i18n="footer_1"></span><span data-i18n="footer_2"></span><span data-i18n="footer_3"></span></div>';
  document.body.append(ft);
  const lb = document.getElementById('langBtn'), lm = document.getElementById('langMenu');
  const closeMenu = () => { lm.hidden = true; lb.setAttribute('aria-expanded', 'false'); };
  lb.onclick = () => { lm.hidden = !lm.hidden; lb.setAttribute('aria-expanded', String(!lm.hidden)); if (!lm.hidden) { const cur = lm.querySelector(`[data-setlang="${LANG}"]`); if (cur) cur.focus(); } };
  lm.onclick = e => { const b = e.target.closest('[data-setlang]'); if (!b) return;
    LANG = b.dataset.setlang; try { localStorage.setItem('lang', LANG); } catch (err) {}
    closeMenu(); lb.focus(); applyI18n(); document.dispatchEvent(new Event('langchange')); };
  document.addEventListener('click', e => { if (!e.target.closest('.langpick')) closeMenu(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lm.hidden) { closeMenu(); lb.focus(); } });
  document.getElementById('themeBtn').onclick = () => {
    const t = isDark() ? 'light' : 'dark'; document.documentElement.dataset.theme = t;
    try { localStorage.setItem('theme', t); } catch (err) {} applyI18n(); };
  applyI18n();
  loadBoost();
}

/* boosted creature and boss of the day, from TibiaData (public API, CORS open).
   Cached per Tibia day: the boost changes at server save, 10:00 Berlin time. */
let BOOST = null;
// animated sprites: creatures in img/c/<slug>.webp, boostable bosses in img/b/<slug>.webp; anything missing falls back to the image from tibia.com
const slugOf = n => String(n).toLowerCase().replace(/[.]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
/* Rashid moves city every day at server save (10:00 Berlin): fixed weekly route, from TibiaWiki */
const RASHID = ['Carlin', 'Svargrond', 'Liberty Bay', 'Port Hope', 'Ankrahmun', 'Darashia', 'Edron']; // index = weekday, 0 = Sunday
function rashidCity() {
  const p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Berlin', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', hourCycle: 'h23' })
    .formatToParts(new Date()).forEach(x => p[x.type] = +x.value || x.value);
  const d = new Date(Date.UTC(p.year, p.month - 1, p.day, p.hour) - 10 * 3600e3);
  return RASHID[d.getUTCDay()];
}
function rashidHtml() {
  const c = rashidCity();
  return `<a class="bst rsh" href="https://tibia.fandom.com/wiki/Rashid" target="_blank" rel="noopener" title="${escS(T('rashid') + ': ' + c)}"><img src="img/npc/rashid.webp" alt="" width="40" height="40"><span><small>${T('rashid')}</small><b>${escS(c)}</b></span></a>`;
}
function renderBoost() {
  const el = document.getElementById('dnBoost');
  if (!el) return;
  BOOST = BOOST || {};
  const one = (x, key, href, dir) => x ? `<a class="bst" href="${href}" target="_blank" rel="noopener" title="${escS(T(key) + ': ' + x.name)}"><img src="img/${dir}/${slugOf(x.name)}.webp" data-remote="${escS(x.img)}" alt="" width="40" height="40" referrerpolicy="no-referrer" onerror="if(this.dataset.remote){this.src=this.dataset.remote;this.dataset.remote=''}else this.style.visibility='hidden'"><span><small>${T(key)}</small><b>${escS(x.name)}</b></span></a>` : '';
  el.innerHTML = one(BOOST.c, 'boost_c', 'https://www.tibia.com/library/?subtopic=creatures' + (BOOST.c && BOOST.c.race ? '&race=' + encodeURIComponent(BOOST.c.race) : ''), 'c')
    + one(BOOST.b, 'boost_b', 'https://www.tibia.com/library/?subtopic=boostablebosses', 'b')
    + rashidHtml();
  el.hidden = !el.innerHTML;
  document.body.classList.toggle('has-boost', !el.hidden);
  document.dispatchEvent(new Event('boostready'));
}
function loadBoost() {
  // Show the saved copy right away, then ask TibiaData again if it is older than 20 minutes.
  // The boost changes at server save and TibiaData can take a while to catch up, so a fixed "per day" cache could keep yesterday's creature.
  let c = null;
  try { c = JSON.parse(localStorage.getItem('boosted-v1') || 'null'); } catch (e) {}
  if (c && (c.c || c.b)) { BOOST = c; renderBoost(); }
  if (c && c.t && Date.now() - c.t < 20 * 60e3) return;
  const get = u => fetch('https://api.tibiadata.com/v4/' + u, { cache: 'no-store' }).then(r => r.ok ? r.json() : null).catch(() => null);
  Promise.all([get('creatures'), get('boostablebosses')]).then(([a, b]) => {
    const cr = a && a.creatures && a.creatures.boosted, bo = b && b.boostable_bosses && b.boostable_bosses.boosted;
    if (!cr && !bo) return;
    BOOST = { t: Date.now(), c: cr && cr.name ? { name: cr.name, race: cr.race, img: cr.image_url } : null, b: bo && bo.name ? { name: bo.name, img: bo.image_url } : null };
    try { localStorage.setItem('boosted-v1', JSON.stringify(BOOST)); } catch (e) {}
    renderBoost();
  });
}
setInterval(() => { if (!document.hidden && document.getElementById('dnBoost')) loadBoost(); }, 20 * 60e3);
document.addEventListener('visibilitychange', () => { if (!document.hidden && document.getElementById('dnBoost')) loadBoost(); });

/* supporters: data/donors.json -> {donors:[{character, coins, date}]} */
let DONORS = null;
const escS = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const numLoc = n => n.toLocaleString({ pt: 'pt-BR', en: 'en-US', es: 'es-ES', pl: 'pl-PL' }[LANG] || 'en-US');
function rankedDonors() {
  const tot = {};
  (DONORS || []).forEach(d => { if (d && d.character) tot[d.character] = (tot[d.character] || 0) + (+d.coins || 0); });
  return Object.entries(tot).sort((a, b) => b[1] - a[1]);
}
/* Top 3 get the gold, silver and bronze medals from the game. Empty places show "---" until someone donates. */
const MEDAL_IMG = ['gold', 'silver', 'bronze'];
function medalHtml(i) {
  return i < 3 ? `<img class="tmedal" src="img/medal-${MEDAL_IMG[i]}.webp" alt="${i + 1}" width="32" height="32">` : `<span class="medal">${i + 1}</span>`;
}
function podium(n) {
  const list = rankedDonors();
  return Array.from({ length: Math.max(n, Math.min(list.length, 10)) }, (_, i) => list[i] || null);
}
function renderSupStrip() {
  const el = document.getElementById('sup');
  if (!el || DONORS === null) return;
  const list = podium(3);
  el.innerHTML = `<span class="t">${T('sup_title')}</span><ol>${list.map((d, i) => d
      ? `<li>${medalHtml(i)}${escS(d[0])} <b>${numLoc(d[1])} TC</b></li>`
      : `<li class="open">${medalHtml(i)}<span>---</span></li>`).join('')}</ol>` + `<a class="go" href="apoiar.html">${T('sup_go')}</a>`;
}
function loadSupporters(cb) {
  if (!DONATIONS_ON) return;
  fetch('data/donors.json', { cache: 'no-cache' }).then(r => r.json()).then(j => { DONORS = j.donors || []; })
    .catch(() => { DONORS = []; }).finally(() => { renderSupStrip(); if (cb) cb(); });
}
document.addEventListener('langchange', renderSupStrip);

/* site settings: data/site.json -> {tibiaCharacter, creatorName, contactEmail, supabaseUrl, supabaseKey} */
let CONFIG_P = null;
function loadConfig(cb) { CONFIG_P = CONFIG_P || fetch('data/site.json', { cache: 'no-cache' }).then(r => r.json()).catch(() => ({})); CONFIG_P.then(c => cb(c || {})); }
