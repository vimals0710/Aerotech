/* Shares records and CVs through Supabase. Load AFTER supabase-auth.js. */
const SHARED = { customers: 'Sales', sales: 'Sales', pos: 'Sales', invoices: 'Accounts', challans: 'Accounts', expenses: 'Accounts',
  skus: 'Inventory / SKUs', service: 'Service', projects: 'Service', hr: 'Human Resource', candidates: 'Human Resource' };
const known = new Map();           // "collection|id" -> last copy seen in the cloud
const keyOf = (c, r) => c + '|' + (r.id ?? r.code);
const stable = x => JSON.stringify(x, (k, v) => v && typeof v == 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort()) : v);
const rowOf = (c, r) => ({ collection: c, id: String(r.id ?? r.code), data: r });
const plainSetItem = Storage.prototype.setItem;
let ready = false, lastSync = 0, queue = Promise.resolve();
const check = ({ data, error }) => { if (error) throw error; return data; };
const saveLocal = () => { try { plainSetItem.call(localStorage, KEY, JSON.stringify(S)); } catch (e) {} };

async function push() {
  for (const [c, module] of Object.entries(SHARED)) {
    if (!canWriteModule(module)) continue;
    for (const r of S[c] || []) {
      const key = keyOf(c, r), now = stable(r);
      if (known.get(key) === now) continue;
      const res = known.has(key)
        ? await sbc.from('records').update({ data: r, updated_at: new Date().toISOString() }).eq('collection', c).eq('id', String(r.id ?? r.code))
        : await sbc.from('records').insert(rowOf(c, r));
      if (res.error?.code == '23505') { alert(`${r.id ?? r.code} was already created on another device. Your new entry was not shared. Please add it again.`); continue; }
      check(res);
      known.set(key, now);
    }
  }
}

async function fetchAll() {
  const rows = [];
  for (let from = 0; ; from += 1000) {
    const page = check(await sbc.from('records').select('collection,id,data').order('seq').range(from, from + 999));
    rows.push(...page);
    if (page.length < 1000) return rows;
  }
}

// One time only: copy this device's records and CVs into an empty cloud.
async function firstUpload() {
  if (currentUser.role != 'Admin' || !confirm('The cloud is empty. Upload the records on THIS device? Press OK only on the computer that has your correct data.')) return false;
  for (const r of S.candidates || []) {
    const file = r.cvKey && await localCv('readonly', st => st.get(r.cvKey));
    if (file) check(await sbc.storage.from('cvs').upload(r.cvKey, file, { upsert: true }));
  }
  const rows = Object.keys(SHARED).flatMap(c => [...new Map((S[c] || []).map(r => [keyOf(c, r), rowOf(c, r)])).values()]);
  check(await sbc.from('records').insert(rows));
  return true;
}

async function sync() {
  if (ready) await push();
  let rows = await fetchAll();
  if (!rows.length && !ready) { if (!await firstUpload()) return; rows = await fetchAll(); }
  if (d.open) return;              // never swap records under an open form
  const before = stable(Object.keys(SHARED).map(c => S[c]));
  known.clear();
  for (const c of Object.keys(SHARED)) S[c] = rows.filter(x => x.collection == c).map(x => x.data);
  rows.forEach(x => known.set(x.collection + '|' + x.id, stable(x.data)));
  S.demoAdded = S.stockLoaded = true;
  ready = true;
  saveLocal();
  if (before != stable(Object.keys(SHARED).map(c => S[c]))) show(cur);
}

const run = task => (queue = queue.then(task).catch(e => alert('Cloud sync failed: ' + e.message)));

Storage.prototype.setItem = function (k, v) {
  plainSetItem.call(this, k, v);
  if (this === localStorage && k === KEY && ready && currentUser) run(push);
};

// A changed ID renames the cloud row, so the old one is not left behind.
window.renameRecord = (c, from, record) => {
  if (!ready) return;
  run(async () => {
    check(await sbc.from('records').update({ id: String(record.id), data: record, updated_at: new Date().toISOString() }).eq('collection', c).eq('id', String(from)));
    known.delete(c + '|' + from);
    known.set(keyOf(c, record), stable(record));
  });
};

const localDelete = deleteRecord;
deleteRecord = function (key, record) {
  localDelete(key, record);
  if (ready && SHARED[key] && !S[key].includes(record)) run(async () => {
    check(await sbc.from('records').delete().eq('collection', key).eq('id', String(record.id ?? record.code)));
    known.delete(keyOf(key, record));
  });
};

// CVs now live in a private Supabase Storage bucket.
const localCv = cvStore;
cvStore = async (mode, task) => task({
  get: async k => check(await sbc.storage.from('cvs').download(k)),
  put: async (file, k) => check(await sbc.storage.from('cvs').upload(k, file, { upsert: true })),
  delete: async k => check(await sbc.storage.from('cvs').remove([k]))
});

setInterval(() => {
  if (!currentUser) { ready = false; lastSync = 0; return; }
  if (d.open || Date.now() - lastSync < 20000) return;
  lastSync = Date.now();
  run(sync);
}, 2000);
