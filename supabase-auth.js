/* Supabase login. Load AFTER app.js: these functions replace the local-only ones. */
const SUPABASE_URL = 'https://dijjprkkumoesjuvgons.supabase.co';   // Project URL
const SUPABASE_KEY = 'sb_publishable_V1al3ekg-_mK41nFmP7ZBQ_nLi8v-Dc';             // publishable key (safe to be public)
const EMAIL_DOMAIN = '@aerotech.local';                       // User ID "sanjai" = sanjai@aerotech.local

const sbc = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { storage: window.sessionStorage } });
const loginError = m => { document.getElementById('login-msg').textContent = m; };

// Ignore any old laptop-only session until Supabase confirms who this is.
currentUser = null;
S.users = [];
syncGate();

async function loadSession() {
  const { data: { session } } = await sbc.auth.getSession();
  if (!session) return;
  const { data, error } = await sbc.from('profiles').select('*').order('user_id');
  if (error) return loginError('Could not load profile: ' + error.message);
  S.users = data.map(p => ({ id: p.id, userId: p.user_id, name: p.name, role: p.role, modules: p.modules, active: p.active }));
  const me = S.users.find(u => u.id === session.user.id);
  if (!me || !me.active) {
    await sbc.auth.signOut();
    return loginError('This account is inactive or has no profile.');
  }
  currentUser = { userId: me.userId, name: me.name, role: me.role, modules: me.modules };
  sessionStorage.setItem(AUTH_KEY, JSON.stringify(currentUser));
  syncGate();
}

async function loginUser(e) {
  e.preventDefault();
  const form = e.target, fd = new FormData(form);
  loginError('');
  const uid = String(fd.get('userId')).trim().toLowerCase();
  const { error } = await sbc.auth.signInWithPassword({ email: uid + EMAIL_DOMAIN, password: String(fd.get('password')) });
  if (error) return loginError(error.message);
  form.reset();
  cur = 'Overview';
  await loadSession();
}

async function logoutUser() {
  await sbc.auth.signOut();
  currentUser = null;
  sessionStorage.removeItem(AUTH_KEY);
  syncGate();
}

async function adminSave(body) {
  const { error } = await sbc.functions.invoke('smooth-processor', { body });
  if (!error) return '';
  try { return (await error.context.json()).error || error.message; } catch (x) { return error.message; }
}

async function saveUser(e, idx) {
  e.preventDefault();
  const fd = new FormData(e.target), old = idx >= 0 ? S.users[idx] : null;
  const role = fd.get('role'), active = fd.get('active') === 'true';
  const msg = document.getElementById('u-msg');
  const reason = old ? lockoutReason(idx, role, active) : '';
  const fail = reason || await adminSave({
    id: old?.id,
    userId: old ? old.userId : String(fd.get('userId')).trim().toLowerCase(),
    name: String(fd.get('name')).trim(),
    role, active,
    modules: fd.getAll('mod'),
    password: String(fd.get('password') || '')
  });
  if (fail) { msg.textContent = fail; return; }
  d.close();
  await loadSession();
}

async function toggleUser(idx) {
  if (currentUser?.role !== 'Admin') return alert('Admin role required.');
  const u = S.users[idx], active = !u.active;
  const reason = lockoutReason(idx, u.role, active);
  if (reason) return alert(reason);
  if (!confirm(`${active ? 'Reactivate' : 'Deactivate'} user "${u.userId}"?`)) return;
  const fail = await adminSave({ ...u, active, password: '' });
  if (fail) return alert(fail);
  await loadSession();
}

loadSession();
