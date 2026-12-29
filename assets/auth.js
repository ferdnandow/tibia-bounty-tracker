/* Optional login (Supabase). Stays off until data/site.json has supabaseUrl and supabaseKey.
   The key there is the public "publishable/anon" key; Row Level Security on the table keeps each account's data private. */
const SB_LIB = 'assets/vendor/supabase-2.119.2.js'; // copy of @supabase/supabase-js 2.119.2 (MIT), served from this site
const AUTH = { client: null, user: null, on: false };
function authNeeded() {
  if (/entrar(\.html)?$/.test(location.pathname)) return true;
  if (/[?&#](code|access_token|error|error_description)=/.test(location.search + location.hash)) return true;
  try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i) || ''; if (k.indexOf('sb-') === 0 && k.indexOf('-auth-token') > 0) return true; } } catch (e) {}
  return false;
}
AUTH.ready = new Promise(resolve => {
  loadConfig(c => {
    if (!c.supabaseUrl || !c.supabaseKey) { resolve(null); return; }
    // The login library (220 KB) is loaded only when it can be needed: on the sign-in page,
    // when coming back from a sign-in link, or when this browser already has a session saved.
    if (!authNeeded()) { resolve(null); return; }
    const s = document.createElement('script');
    s.src = SB_LIB;
    s.onload = async () => {
      try {
        AUTH.client = window.supabase.createClient(c.supabaseUrl, c.supabaseKey, { auth: { persistSession: true, detectSessionInUrl: true, flowType: 'pkce' } });
        AUTH.on = true;
        const { data } = await AUTH.client.auth.getSession();
        AUTH.user = data && data.session ? data.session.user : null;
        AUTH.client.auth.onAuthStateChange((ev, session) => {
          AUTH.user = session ? session.user : null;
          paintLoginBtn();
          document.dispatchEvent(new CustomEvent('authchange', { detail: ev }));
        });
      } catch (e) { AUTH.client = null; AUTH.on = false; }
      paintLoginBtn();
      resolve(AUTH.client);
    };
    s.onerror = () => resolve(null);
    document.head.append(s);
  });
});
function authName(u) {
  if (!u) return '';
  const m = u.user_metadata || {};
  return m.full_name || m.name || m.user_name || m.preferred_username || (u.email || '').split('@')[0];
}
function paintLoginBtn() {
  const b = document.querySelector('.loginbtn');
  if (!b) return;
  const span = b.querySelector('span');
  if (AUTH.user) {
    b.classList.add('in');
    span.removeAttribute('data-i18n');
    span.textContent = authName(AUTH.user);
    b.setAttribute('aria-label', T('nav_account') + ': ' + authName(AUTH.user));
  } else {
    b.classList.remove('in');
    span.setAttribute('data-i18n', 'nav_login');
    span.textContent = T('nav_login');
    b.setAttribute('aria-label', T('nav_login'));
  }
}
document.addEventListener('langchange', paintLoginBtn);

/* Cloud copy of the tasks: one row per account in table user_data. */
async function cloudGet() {
  if (!AUTH.client || !AUTH.user) return null;
  const { data, error } = await AUTH.client.from('user_data').select('rows, updated_at').eq('user_id', AUTH.user.id).maybeSingle();
  if (error) throw error;
  return data; // null when the account has nothing saved yet
}
async function cloudPut(rows) {
  if (!AUTH.client || !AUTH.user) return null;
  const { data, error } = await AUTH.client.from('user_data').upsert({ user_id: AUTH.user.id, rows }).select('updated_at').single();
  if (error) throw error;
  return data.updated_at;
}
