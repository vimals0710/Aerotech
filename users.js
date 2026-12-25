/* Multi-user login. Loaded after app.js and overrides only the sign-in parts.
   Leave both values empty for preview mode (users stay in this browser only). */
const SUPABASE_URL = 'https://dijjprkkumoesjuvgons.supabase.co';
const SUPABASE_KEY = 'sb_publishable_V1al3ekg-_mK41nFmP7ZBQ_nLi8v-Dc';
const CLOUD = !!(SUPABASE_URL && SUPABASE_KEY);
const ID_RULE = /^[a-z0-9._-]{3,30}$/;

async function rpc(fn, args) {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/${fn}`, {
    method: 'POST',
    headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(args)
  });
  const out = await res.json().catch(() => null);
  if (!res.ok) throw new Error(out?.message || 'Server error');
  return out;
}

const persist = () => localStorage.setItem(KEY, JSON.stringify(S));
const findUser = id => S.users.find(u => u.userId.toLowerCase() === id);
function needAdmin() {
  const me = currentUser && findUser(currentUser.userId);
  if (!me || me.active === false || me.role !== 'Admin') throw new Error('Admin access required.');
}

const api = CLOUD ? {
  login: (id, pw) => rpc('erp_login', { p_user: id, p_password: pw }),
  me: () => rpc('erp_me', { p_token: currentUser.token || null }),
  logout: token => rpc('erp_logout', { p_token: token }),
  list: () => rpc('erp_list_users', { p_token: currentUser.token }),
  create: (id, name, role, pw) => rpc('erp_create_user', { p_token: currentUser.token, p_user: id, p_name: name, p_role: role, p_password: pw }),
  setActive: (id, on) => rpc('erp_set_active', { p_token: currentUser.token, p_user: id, p_active: on }),
  reset: (id, pw) => rpc('erp_reset_password', { p_token: currentUser.token, p_user: id, p_password: pw })
} : {
  async login(id, pw) {
    const hash = await sha256(pw), u = findUser(id);
    return u && u.active !== false && u.passHash === hash ? { userId: u.userId, name: u.name, role: u.role } : null;
  },
  async me() { const u = findUser(currentUser.userId); return u && u.active !== false ? { userId: u.userId, name: u.name, role: u.role } : null; },
  async logout() {},
  async list() { needAdmin(); return S.users.map(u => ({ userId: u.userId, name: u.name, role: u.role, active: u.active !== false })); },
  async create(id, name, role, pw) {
    needAdmin();
    if (findUser(id)) throw new Error('That User ID already exists.');
    S.users.push({ userId: id, name, role, passHash: await sha256(pw), active: true }); persist();
  },
  async setActive(id, on) {
    needAdmin();
    if (id === currentUser.userId) throw new Error('You cannot deactivate your own ID.');
    findUser(id).active = on; persist();
  },
  async reset(id, pw) { needAdmin(); findUser(id).passHash = await sha256(pw); persist(); }
};

function setSession(user) {
  currentUser = user;
  if (user) sessionStorage.setItem(AUTH_KEY, JSON.stringify(user));
  else sessionStorage.removeItem(AUTH_KEY);
  renderAuthBar();
}

// true = still allowed, false = signed out or deactivated, null = server unreachable
async function checkSession() {
  if (!currentUser) return false;
  try {
    const u = await api.me();
    setSession(u ? { ...u, token: currentUser.token } : null);
    return !!u;
  } catch (e) { return null; }
}

function renderAuthBar() {
  const bar = document.getElementById('auth-bar');
  if (!bar) return;
  bar.innerHTML = currentUser
    ? `<span class="auth-chip" ${currentUser.role === 'Admin' ? 'onclick="manageUsers()"' : ''}>${esc(currentUser.name)} (${esc(currentUser.userId)})</span><button type="button" class="go alt" onclick="logoutUser()">Sign Out</button>`
    : `<button type="button" class="go alt" onclick="requireAuth(() => show(cur))">Sign In</button>`;
}

function requireAuth(onSuccess) {
  if (currentUser) return onSuccess();
  pendingAuthAction = onSuccess;
  const hint = CLOUD ? '' : '<p class="audit-note">Demo accounts: <b>sanjai</b> / <b>Aerotech@123</b> &bull; <b>swati</b> / <b>Swati@123</b> (rotate passwords before live use).</p>';
  d.innerHTML = `<div class="tk"><div class="tkh"><span><b>Sign In Required</b></span><button type="button" class="go alt" onclick="pendingAuthAction=null;d.close()">Close</button></div><form onsubmit="loginUser(event)"><div class="tkg"><label>User ID<input name="userId" required autocomplete="username"></label><label>Password<input name="password" type="password" required autocomplete="current-password"></label></div><p id="auth-msg" role="alert"></p><button class="go">Sign In</button>${hint}</form></div>`;
  if (!d.open) d.showModal();
}

async function loginUser(e) {
  e.preventDefault();
  const fd = new FormData(e.target), msg = document.getElementById('auth-msg');
  try {
    const user = await api.login(String(fd.get('userId')).trim().toLowerCase(), String(fd.get('password')));
    if (!user || user.error) { msg.textContent = user?.error || 'Invalid User ID or password.'; return; }
    d.close();
    setSession(user);
    const fn = pendingAuthAction;
    pendingAuthAction = null;
    if (fn) fn();
  } catch (x) { msg.textContent = 'Could not reach the login server. Try again.'; }
}

function logoutUser() {
  const token = currentUser?.token;
  setSession(null);
  api.logout(token).catch(() => {});
}

function edit(i) {
  requireAuth(async () => {
    const ok = await checkSession();
    if (ok) openEdit(i);
    else if (ok === false) edit(i);
  });
}

const originalSave = save;
save = async function (e, i) {
  e.preventDefault();
  const ok = await checkSession();
  if (ok) return originalSave(e, i);
  document.getElementById('msg').textContent = ok === false
    ? 'Not saved: you are signed out or this ID is deactivated.'
    : 'Not saved: the login server could not be reached.';
};

async function manageUsers(note = '') {
  let users;
  try { users = await api.list(); }
  catch (e) { await checkSession(); note = e.message; users = []; }
  d.innerHTML = `<div class="tk"><div class="tkh"><span><b>Manage Users</b></span><button type="button" class="go alt" onclick="d.close()">Close</button></div>
<p id="um" role="alert">${esc(note)}</p>
<table><tr><th>User ID</th><th>Name</th><th>Role</th><th>Status</th><th>Actions</th></tr>${users.map(u => `<tr><td>${esc(u.userId)}</td><td>${esc(u.name)}</td><td>${esc(u.role)}</td><td><span class="pill ${u.active ? 'ok' : 'warn'}">${u.active ? 'Active' : 'Deactivated'}</span></td><td>${u.userId === currentUser.userId ? '' : `<button type="button" class="go alt" onclick="toggleUser(this,'${u.userId}',${!u.active})">${u.active ? 'Deactivate' : 'Reactivate'}</button> `}<button type="button" class="go alt" onclick="resetForm('${u.userId}')">Reset password</button></td></tr>`).join('')}</table>
<div id="uf"><h4>Add user</h4><form onsubmit="addUser(event)"><div class="tkg"><label>User ID<input name="id" required autocomplete="off"></label><label>Full name<input name="name" required></label><label>Role<select name="role"><option>Staff</option><option>Admin</option></select></label><label>Temporary password<input name="pw" type="password" minlength="8" required autocomplete="new-password"></label></div><button class="go">Create User</button></form></div></div>`;
  if (!d.open) d.showModal();
}

async function userAction(task, done) {
  try { await task(); await manageUsers(done); }
  catch (e) { document.getElementById('um').textContent = e.message; }
}

function addUser(e) {
  e.preventDefault();
  const x = Object.fromEntries(new FormData(e.target)), id = x.id.trim().toLowerCase();
  if (!ID_RULE.test(id)) { document.getElementById('um').textContent = 'User ID: 3 to 30 letters, numbers, dot, dash or underscore.'; return; }
  userAction(() => api.create(id, x.name.trim(), x.role, x.pw), `Created ${id}.`);
}

function toggleUser(btn, id, on) {
  if (!on && !btn.dataset.sure) { btn.dataset.sure = 1; btn.textContent = 'Click again to deactivate'; return; }
  userAction(() => api.setActive(id, on), `${id} ${on ? 'reactivated' : 'deactivated'}.`);
}

function resetForm(id) {
  document.getElementById('uf').innerHTML = `<h4>New password for ${id}</h4><form onsubmit="resetPassword(event,'${id}')"><div class="tkg"><label>New password<input name="pw" type="password" minlength="8" required autocomplete="new-password"></label></div><button class="go">Save Password</button> <button type="button" class="go alt" onclick="manageUsers()">Cancel</button></form>`;
}

function resetPassword(e, id) {
  e.preventDefault();
  const pw = new FormData(e.target).get('pw');
  userAction(() => api.reset(id, pw), `Password changed for ${id}.`);
}

if (CLOUD && currentUser && !currentUser.token) setSession(null);
renderAuthBar();
if (currentUser) checkSession();
