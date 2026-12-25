const LOGO = './main-logo.png';
for (const id of ['brand-logo', 'login-logo']) {
  const img = document.getElementById(id);
  if (img) {
    img.src = LOGO;
    img.onerror = () => {
      console.warn('Logo failed to load:', img.currentSrc || LOGO);
      img.style.display = 'none';
    };
  }
}

const ALL_MODULES = ['Overview', 'Sales', 'Accounts', 'Inventory / SKUs', 'Service', 'Human Resource', 'Maintenance'];
const ROLE_PERMS = {
  Admin: ALL_MODULES,
  Accounts: ['Overview', 'Sales', 'Accounts', 'Inventory / SKUs'],
  Service: ['Overview', 'Service', 'Inventory / SKUs'],
  HR: ['Overview', 'Human Resource'],
  Viewer: ['Overview', 'Sales', 'Accounts', 'Inventory / SKUs', 'Service', 'Human Resource']
};

const SEED = {
  sales: [
    { id: 'SO-26-014', date: '10-Apr-26', customer: 'Concentrix Daksh Services India Pvt. Ltd.', contact: 'IT Infra Procurement', item: 'Tower-A Passive Cabling & Patch Panels', amount: 503890, stage: 'Won' },
    { id: 'SO-26-015', date: '18-Apr-26', customer: 'British Asian Indian Foundation', contact: 'Admin Desk', item: 'Annual Storage & Backup Expansion', amount: 96000, stage: 'Proposal' }
  ],
  challans: [
    { id: '6590', date: '14.05.2026', issuedTo: 'British Asian Indian Foundation', address: '302, Third Floor, Suncity Business Tower, Sector-54, Golf Course Road, Gurugram, Haryana - 122003', carrier: 'By Porter', modeOfDispatch: 'By Courier / By Hand', docketNo: 'Dkt. No. - By Porter', freight: 'PAID', insurance: 'Covered', particulars: '1 TB HDD External Seagate Expansion (STKM1000400) S/No: NT1FKCMT', qty: '01 Nos.', remarks: 'For Sale', preparedBy: 'Swati', checkedBy: 'Swati', status: 'Delivered' }
  ],
  invoices: [
    { id: 'ASPL/26-27/7', copyType: 'ORIGINAL FOR RECIPIENT', dated: '14-Apr-26', ewayBill: '721624692201', irn: '1b69551280fb55422274e9dddc64831a04ca21be124c095280c7b9874e458cdd', ackNo: '172619989299079', ackDate: '14-Apr-26', deliveryNote: '6504', deliveryNoteDate: '14-Apr-26', paymentTerms: '45 Days', buyerOrderNo: 'PO-IDAKP-26003006', orderDate: '24-Mar-26', dispatchedThrough: 'By Porter', destination: 'SP Infocity', buyerName: 'Concentrix Daksh Services India Private Limited, HR', buyerAddress: '3rd (Tower A) & 7th Floor (Tower A&B), In SP Infocity, Industrial Plot 243, Udyog Vihar, Dundahera, Gurugram-122016', buyerGstin: '06AABCD4187D1ZW', buyerState: 'Haryana, Code: 06', description: 'IT Passive Cabling Work For 5th Floor, Tower-A, SP Infocity Gurgaon - New Cabling (CS 1375055-YL/BL Modular Jacks, Patch Cords, Patch Panels, Existing 460 Workstations)', hsn: '85444992', qty: 1, unit: 'NO.', rate: 503890, discPct: 0, igstRate: 18, signatory: 'Sanjai Kumar Vishwakarma', status: 'Pending' },
    { id: 'ASPL/26-27/8', copyType: 'ORIGINAL FOR RECIPIENT', dated: '20-Apr-26', ewayBill: '721624692880', irn: '9a11551280fb55422274e9dddc64831a04ca21be124c095280c7b9874e459aa', ackNo: '172619989311204', ackDate: '20-Apr-26', deliveryNote: '6590', deliveryNoteDate: '14-May-26', paymentTerms: '30 Days', buyerOrderNo: 'PO-BAIF-9910', orderDate: '10-Apr-26', dispatchedThrough: 'By Porter', destination: 'Gurugram', buyerName: 'British Asian Indian Foundation', buyerAddress: '302, Third Floor, Suncity Business Tower, Sector-54, Golf Course Road, Gurugram, Haryana - 122003', buyerGstin: '06AAECB4412K1Z5', buyerState: 'Haryana, Code: 06', description: '1 TB HDD External Seagate Expansion (STKM1000400) S/No: NT1FKCMT', hsn: '84717020', qty: 1, unit: 'NO.', rate: 6400, discPct: 0, igstRate: 18, signatory: 'Sanjai Kumar Vishwakarma', status: 'Paid' },
    { id: 'ASPL/26-27/9', copyType: 'ORIGINAL FOR RECIPIENT', dated: '14-Apr-26', ewayBill: '', irn: '0901042c38b38b4acbef3fac6f642f16652eab5592e392936f6156e19f4a07ca', ackNo: '172619989741800', ackDate: '14-Apr-26', deliveryNote: '6476', deliveryNoteDate: '8-Apr-26', paymentTerms: 'ONLINE', buyerOrderNo: 'PO-IDAKP-26003006', orderDate: '24-Mar-26', dispatchedThrough: 'BY PORTER', destination: 'SP INFOCITY', buyerName: 'Concentrix Daksh Services India Private Limited, HR', buyerAddress: '3rd (Tower A) & 7th Floor (Tower A&B), In SP Infocity, Industrial Plot 243, Udyog Vihar, Dundahera, Gurugram-122016', buyerGstin: '06AABCD4187D1ZW', buyerState: 'Haryana, Code: 06', description: 'IT Passive Cabling Work FOR 5TH FLOOR, TOWER-A, SP INFOCITY, GGN - NEW CABLING (CS 884036314/10 CAT-6 UTP CABLE - 10 BOX)', hsn: '85444992', qty: 1, unit: 'NO.', rate: 91500, discPct: 0, igstRate: 18, signatory: 'Sanjai Kumar Vishwakarma', status: 'Pending' },
    { id: 'ASPL/26-27/10', copyType: 'ORIGINAL FOR RECIPIENT', dated: '14-Apr-26', ewayBill: '761624719049', irn: '0f2674c2034df1b40f98623577dd26960a694dee6945e5beb0ccd616d6fe16a2', ackNo: '172619989922140', ackDate: '14-Apr-26', deliveryNote: '6462, 6494, 6504', deliveryNoteDate: '7-Apr-26, 11-Apr-26, 14-Apr-26', paymentTerms: '45 DAYS', buyerOrderNo: 'PO-IDAKP-26003006', orderDate: '24-Mar-26', dispatchedThrough: 'BY PORTER', destination: 'SP INFOCITY', buyerName: 'Concentrix Daksh Services India Private Limited, HR', buyerAddress: '3rd (Tower A) & 7th Floor (Tower A&B), In SP Infocity, Industrial Plot 243, Udyog Vihar, Dundahera, Gurugram-122016', buyerGstin: '06AABCD4187D1ZW', buyerState: 'Haryana, Code: 06', description: 'IT Passive Cabling Work For 5th Floor, Tower-A, SP Infocity, Gurgaon - NEW CABLING (CS 884036314/10 Cat-6 Utp CABLE - 13 BOX, CS 235001-2 Dual FAce Plate 3x3 200 Nos.), EXISTING WORKSTATIONS (CS 235001-2 Dual Face Plate 3x3 - 200 Nos.), LOCAL COMPONENTS (Cable Tie 200mm 30 Pkts.)', hsn: '85444992', qty: 1, unit: 'NO.', rate: 168850, discPct: 0, igstRate: 18, signatory: 'Sanjai Kumar Vishwakarma', status: 'Pending' }
  ],
  pos: [
    { id: 'PO-IDAKP-26003006', vendor: 'CommScope India Pvt. Ltd.', item: 'Cat6A Cabling & Patch Panels', amount: 345000, status: 'Open' },
    { id: 'PO-AT-2604', vendor: 'Seagate Distributors Delhi', item: '1 TB External HDD Stock', amount: 48000, status: 'Closed' }
  ],
  skus: [
    { code: 'SKU-8544', name: 'IT Passive Cabling Kit (Tower-A)', hsn: '85444992', stock: 18, rate: 503890 },
    { code: 'SKU-HDD1T', name: 'Seagate Expansion 1TB HDD', hsn: '84717020', stock: 12, rate: 6400 }
  ],
  expenses: [
    { id: 'EXP-101', category: 'Logistics & Porter', vendor: 'Porter Enterprise', amount: 14200, date: '14-Apr-26' },
    { id: 'EXP-102', category: 'Office & Tower Ops', vendor: 'Pragati Devika Facilities', amount: 38500, date: '01-Apr-26' }
  ],
  hr: [
    { id: 'EMP-101', name: 'Sanjai Kumar Vishwakarma', role: 'Authorized Signatory / Operations', department: 'Operations', attendance: 'Present', salary: 85000, phone: '+91-98110-00101' },
    { id: 'EMP-102', name: 'Swati Sharma', role: 'Dispatch & Billing Coordinator', department: 'Logistics & Accounts', attendance: 'Present', salary: 42000, phone: '+91-98110-00102' }
  ],
  service: [
    { id: 'SRV-901', date: '16-Apr-26', client: 'Concentrix Daksh Services India Pvt. Ltd.', asset: 'Tower-A Patch Panel & RJ45 Rack', engineer: 'Rahul Verma', sla: '4h Critical', status: 'Open', notes: 'Port labeling & continuity verification after cabling.' },
    { id: 'SRV-902', date: '12-Apr-26', client: 'British Asian Indian Foundation', asset: 'Seagate External 1TB Backup Unit', engineer: 'Swati Sharma', sla: '24h Standard', status: 'Closed', notes: 'Handover & health check completed.' }
  ]
};

const KEY = 'aerotech_preview_v9';
const AUTH_KEY = 'aerotech_auth_v2';
const DEFAULT_USERS = [
  { userId: 'sanjai', name: 'Sanjai Kumar Vishwakarma', role: 'Admin', active: true, passHash: 'dda24b2e8b0d5935babdad5405d2282487bc98b0cc00ea0bbf09c11ebccc951d' },
  { userId: 'swati',  name: 'Swati Sharma',               role: 'Accounts', active: true, passHash: 'd8ab7102d08437821d09f764db77dca353d7a0f74fe7ad4f92dc46e7d924fe22' }
];

let cur = 'Overview', f = 'All', maintTab = 'Users';

SEED.customers = [...new Map(SEED.invoices.map(i => [i.buyerName, { name: i.buyerName, address: i.buyerAddress, gstin: i.buyerGstin, state: i.buyerState }])).values()]
  .map((c, n) => ({ id: 'CUS-00' + (n + 1), ...c }));

Object.assign(SEED.invoices[0], { consigneeName: '', consigneeAddress: '', referenceNo: '', otherReferences: '', dispatchDocNo: '', termsOfDelivery: '' });
Object.assign(SEED.challans[0], {
  date: '13/05/26',
  issuedTo: 'Concentrix Daksh Services India Private Limited, HR',
  address: '3rd (Tower A) & 7th Floor (Tower A & B) in SP Infocity, Industrial Plot 243, Udyog Vihar, Dundahera, Gurugram-122016',
  stateCode: '06',
  gstin: '06AABCD4187D1ZW',
  carrier: '',
  poNo: '',
  particulars: '884036314/10 Netconnect Cat 6 305 Mtr LSZH Cable Box Grey',
  qty: '1 Nos.',
  remarks: 'For Sales',
  docketNo: 'By Hand',
  freight: 'NA',
  insurance: '',
  preparedBy: '',
  checkedBy: ''
});

const ITEMS = ['Cat6 UTP Cable Box 305 m', '24-Port Patch Panel', '8-Port PoE Switch', '9U Wall Mount Rack', 'RJ45 Modular Jacks (pack of 50)', 'Single Mode Fibre Patch Cord', '1 kVA Online UPS', 'Wi-Fi 6 Access Point', 'Dual Face Plate 3x3', 'SFP Transceiver Module'];
const PEOPLE = ['Amit Sharma', 'Priya Nair', 'Rohit Bansal', 'Neha Gupta', 'Karan Malhotra', 'Sneha Iyer', 'Vikas Yadav', 'Pooja Mehta', 'Arjun Kapoor', 'Ritu Chauhan'];
const VEND = ['Orbit Cable Supplies', 'Meridian Network Traders', 'Skyline Infra Parts', 'Prism IT Distributors', 'Vertex Electricals', 'Zenith Rack Works', 'Falcon Fibre House', 'Apex Power Systems', 'Quanta Components', 'Delta Office Services'];
const PLACE = ['Sector-18', 'Udyog Vihar Phase 1', 'Sector-44', 'DLF Phase 3', 'Sector-32', 'MG Road', 'Sector-48', 'Sohna Road', 'Sector-29', 'Golf Course Road'];
const ROLE = ['Network Engineer', 'Accounts Executive', 'Field Technician', 'Sales Executive', 'Project Coordinator', 'HR Executive', 'Cabling Technician', 'Store Keeper', 'Service Engineer', 'Office Administrator'];
const DEPT = ['Service', 'Accounts', 'Service', 'Sales', 'Operations', 'HR', 'Operations', 'Stores', 'Service', 'Admin'];
const EXP = ['Travel', 'Courier', 'Tools', 'Internet', 'Stationery', 'Electricity', 'Vehicle Fuel', 'Staff Welfare', 'Repairs', 'Printing'];
const ISSUE = ['Network port not working', 'Patch panel labelling', 'Switch rebooting often', 'Wi-Fi coverage gap', 'Cable fault on workstation', 'Rack cleanup request', 'UPS backup failure', 'Fibre link down', 'New desk cabling', 'CCTV cable check'];

for (let n = 1; n <= 10; n++) {
  const p = String(n).padStart(2, '0');
  const name = ['Bluepine Infotech', 'Kestrel Logistics', 'Marigold Healthcare', 'Silverbrook Foods', 'Northwind Textiles', 'Indigo Crest Realty', 'Saffron Peak Consulting', 'Lotusfield Education', 'Copperleaf Motors', 'Riverstone Analytics'][n - 1] + ' Pvt. Ltd.';
  const dt = `${String(26 - n * 2).padStart(2, '0')}-Dec-26`;
  const item = ITEMS[n - 1];
  const amt = 5000 * n;
  const add = (k, o) => SEED[k].push({ ...SEED[k][0], ...o });

  add('customers', { id: 'CUS-' + String(n + 2).padStart(3, '0'), name, address: PLACE[n - 1] + ', Gurugram', gstin: 'SAMPLE-GSTIN-' + p, state: 'Haryana, Code: 06' });
  add('sales', { id: 'SO-26-0' + (15 + n), date: dt, customer: name, contact: PEOPLE[n % 10], item, amount: amt, stage: n % 2 ? 'Proposal' : 'Won' });
  add('pos', { id: `PO/${name.slice(0, 3).toUpperCase()}/${[482, 17, 9031, 256, 73, 6410, 128, 5, 777, 39][n - 1]}`, vendor: name, item, amount: amt, status: n % 3 ? 'Open' : 'Closed' });
  add('invoices', { sample: true, id: 'ASPL/26-27/' + (10 + n), dated: dt, ewayBill: '', irn: 'SAMPLE', ackNo: 'SAMPLE', ackDate: dt, deliveryNote: String(6590 + n), deliveryNoteDate: dt, buyerOrderNo: 'PO/SAMPLE/' + p, orderDate: dt, buyerName: name, buyerAddress: PLACE[n - 1] + ', Gurugram', buyerGstin: 'SAMPLE-GSTIN-' + p, description: item, rate: amt, status: n % 2 ? 'Pending' : 'Paid' });
  add('challans', { sample: true, carrier: 'By Porter', gstin: 'SAMPLE-GSTIN-' + p, poNo: 'PO/SAMPLE/' + p, qty: n + ' Nos.', id: String(6590 + n), date: dt, issuedTo: name, address: PLACE[n - 1] + ', Gurugram', particulars: item, status: n % 2 ? 'Pending' : 'Delivered' });
  add('expenses', { id: 'EXP-' + (102 + n), category: EXP[n - 1], vendor: VEND[n - 1], amount: 500 * n, date: dt });
  add('skus', { code: 'SKU-' + (8544 + n), name: item, hsn: '85444992', stock: n * 3, rate: amt });
  add('hr', { id: 'EMP-' + (102 + n), name: PEOPLE[n - 1], role: ROLE[n - 1], department: DEPT[n - 1], attendance: n % 4 ? 'Present' : 'Absent', salary: 20000 + n * 1000, phone: '0000000000' });
  add('service', { id: 'SRV-' + (902 + n), date: dt, client: name, asset: item, engineer: ['Sanjai', 'Swati', 'Rahul Verma'][n % 3], sla: n % 3 ? '24h Standard' : '4h Critical', status: n % 5 ? 'Open' : 'Closed', notes: ISSUE[n - 1] });
}

let S = JSON.parse(JSON.stringify(SEED));
try {
  const x = JSON.parse(localStorage.getItem(KEY));
  if (x && x.invoices) S = x;
} catch (e) {}
if (!Array.isArray(S.users) || !S.users.length) {
  S.users = JSON.parse(JSON.stringify(DEFAULT_USERS));
}
if (!Array.isArray(S.backups)) S.backups = [];

let currentUser = null;
try {
  currentUser = JSON.parse(sessionStorage.getItem(AUTH_KEY) || 'null');
} catch (e) {}

const d = document.getElementById('d');
const t = document.getElementById('t');
const st = document.getElementById('st');
const v = document.getElementById('v');
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
const inr = n => '₹' + Number(n || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 });

async function sha256(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}

function actorLabel() {
  return currentUser ? `${currentUser.name} (${currentUser.userId})` : 'Unknown';
}

function allowedModules() {
  if (!currentUser) return [];
  const custom = Array.isArray(currentUser.modules) && currentUser.modules.length ? currentUser.modules : null;
  return custom || ROLE_PERMS[currentUser.role] || ROLE_PERMS.Viewer;
}

function canAccessGroup(groupName) {
  return allowedModules().includes(groupName);
}

function canWriteModule(groupName) {
  if (!currentUser) return false;
  if (currentUser.role === 'Admin') return true;
  if (currentUser.role === 'Viewer') return false;
  if (groupName === 'Maintenance') return false;
  return allowedModules().includes(groupName);
}

function syncGate() {
  const loginScreen = document.getElementById('login-screen');
  const appShell = document.getElementById('app-shell');
  if (!currentUser) {
    if (loginScreen) loginScreen.classList.remove('hidden');
    if (appShell) appShell.classList.add('hidden');
    return;
  }
  if (loginScreen) loginScreen.classList.add('hidden');
  if (appShell) appShell.classList.remove('hidden');
  const allowed = allowedModules();
  if (!allowed.includes(GROUPS.find(g => g[1].includes(cur))?.[0] || cur)) {
    cur = allowed.includes('Overview') ? 'Overview' : (allowed[0] || 'Overview');
  }
  show(cur);
}

async function loginUser(e) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const uid = String(fd.get('userId') || '').trim().toLowerCase();
  const hash = await sha256(String(fd.get('password') || ''));
  const user = S.users.find(u => u.userId.toLowerCase() === uid && u.active !== false && u.passHash === hash);
  const msg = document.getElementById('login-msg');
  if (!user) {
    if (msg) msg.textContent = 'Invalid User ID, password, or inactive account.';
    return;
  }
  if (msg) msg.textContent = '';
  currentUser = {
    userId: user.userId,
    name: user.name,
    role: user.role,
    modules: Array.isArray(user.modules) ? user.modules : ROLE_PERMS[user.role] || ROLE_PERMS.Viewer
  };
  sessionStorage.setItem(AUTH_KEY, JSON.stringify(currentUser));
  e.target.reset();
  cur = 'Overview';
  syncGate();
}

function logoutUser() {
  currentUser = null;
  sessionStorage.removeItem(AUTH_KEY);
  syncGate();
}

function renderAuthBar() {
  const bar = document.getElementById('auth-bar');
  if (!bar || !currentUser) return;
  bar.innerHTML = `<span class="auth-chip">${esc(currentUser.name)} &middot; ${esc(currentUser.role)}</span><button type="button" class="go alt" onclick="logoutUser()">Sign Out</button>`;
}

const LC = {
  invoices: [['description', 'Description'], ['hsn', 'HSN/SAC'], ['qty', 'Qty', 1], ['unit', 'Unit'], ['rate', 'Rate', 1]],
  challans: [['particulars', 'Particulars'], ['qty', 'Qty'], ['remarks', 'Remarks']],
  sales: [['item', 'Item'], ['qty', 'Qty', 1], ['rate', 'Rate', 1]]
};

function lines(k, r) {
  return r.items || [k == 'sales' ? { item: r.item, qty: 1, rate: r.amount } : Object.fromEntries(LC[k].map(c => [c[0], r[c[0]]]))];
}

function row(k, l) {
  return `<div class="ln">${LC[k].map(([c, n, num]) => `<label>${n}<input data-c="${c}" ${num ? 'type="number" step="any" min="0"' : ''} value="${esc(l[c] ?? '')}"></label>`).join('')}<button type="button" class="go alt" onclick="if(this.closest('#lines').children.length>1)this.parentNode.remove()">Remove</button></div>`;
}

function addLine(k) {
  document.getElementById('lines').insertAdjacentHTML('beforeend', row(k, { invoices: { hsn: '85444992', qty: 1, unit: 'NO.' }, challans: { qty: '01 Nos.', remarks: 'For Sale' }, sales: { qty: 1 } }[k]));
}

const base = i => lines('invoices', i).reduce((s, l) => s + l.qty * l.rate, 0) * (1 - i.discPct / 100);
const total = i => base(i) * (1 + i.igstRate / 100);
const M = {
  Customers: ['customers', 'id name address gstin state updatedBy'],
  'Delivery Challans': ['challans', 'id date issuedTo particulars qty carrier status updatedBy'],
  'Tax Invoices': ['invoices', 'id dated buyerName total status updatedBy'],
  'Sales Orders': ['sales', 'id date customer item amount stage updatedBy'],
  'Human Resource': ['hr', 'id name role department attendance salary phone updatedBy'],
  Service: ['service', 'id date client asset engineer sla status notes updatedBy'],
  'Purchase Orders': ['pos', 'id vendor item amount status updatedBy'],
  'Inventory / SKUs': ['skus', 'code name hsn stock rate updatedBy'],
  Expenses: ['expenses', 'id category vendor amount date updatedBy']
};
const label = k => k.replace(/([A-Z])/g, ' $1').replace(/^./, c => c.toUpperCase());
const pill = r => `<span class="pill ${/closed|paid|delivered|won|present|active/i.test(r) ? 'ok' : /open|pending|inactive/i.test(r) ? 'warn' : ''}">${esc(r)}</span>`;
const crit = t => /4h|critical/i.test(t.sla);
const kind = t => t.status == 'Closed' ? 'Closed' : crit(t) ? 'Critical Open' : 'Standard Open';
const age = s => Math.max(0, Math.round((Date.UTC(2026, 11, 25) - Date.parse((/^\d{4}-/.test(s) ? s : s.replace(/-/g, ' ').replace(/(\d\d)$/, '20$1')) + (/^\d{4}-/.test(s) ? '' : ' UTC'))) / 864e5)) || 0;

let pick = null, DR = [];

async function exportTickets() {
  const q = document.getElementById('q').value.trim().toLowerCase();
  const rows = S.service.filter(r => JSON.stringify(r).toLowerCase().includes(q) && (f == 'All' || kind(r) == f) && (!pick || pick.ids.includes(r.id)));
  const cell = x => { let s = String(x ?? ''); if (/^[=+\-@]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
  const data = '\ufeff' + [['Ticket No', 'Opened Date', 'Customer', 'Asset', 'Owner', 'SLA', 'Status', 'Days Pending', 'Summary', 'Created By', 'Updated By'], ...rows.map(t => [t.id, t.date, t.client, t.asset, t.engineer, t.sla, t.status, t.status == 'Closed' ? '' : age(t.date), t.notes, t.createdBy || '', t.updatedBy || ''])].map(r => r.map(cell).join(',')).join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([data], { type: 'text/csv' }));
  a.download = 'aerotech_service_tickets.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function drill(i) { pick = DR[i]; f = 'All'; show('Service'); }

function analytics() {
  DR = [];
  const o = S.service.filter(t => t.status != 'Closed').map(t => ({ ...t, days: age(t.date) })).sort((a, b) => b.days - a.days);
  const bars = (title, groups) => {
    const m = Math.max(1, ...groups.map(g => g[1].length));
    return `<div class="panel"><b>${title}</b>${groups.map(([n, l]) => {
      const c = l.filter(crit).length;
      DR.push({ label: title + ': ' + n, ids: l.map(t => t.id) });
      return `<div class="br click" onclick="drill(${DR.length - 1})"><span>${esc(n)}</span><div class="st"><i style="width:${c / m * 100}%;background:#dc2626"></i><i style="width:${(l.length - c) / m * 100}%;background:#2e3192"></i></div><b>${l.length}</b></div>`;
    }).join('')}<p class="key"><span style="color:#dc2626">■</span> 4h Critical &nbsp; <span style="color:#2e3192">■</span> 24h Standard</p></div>`;
  };
  return `<h3 class="sec">Service analytics &middot; ${o.length} pending tickets</h3><div class="duo">${bars('Pending since (days)', [['0–3', 0, 3], ['4–7', 4, 7], ['8–15', 8, 15], ['Over 15', 16, 1e9]].map(([n, a, b]) => [n, o.filter(t => t.days >= a && t.days <= b)]))}${bars('Pending by engineer', [...new Set(o.map(t => t.engineer))].map(e => [e, o.filter(t => t.engineer == e)]))}</div><div class="card" style="margin-top:18px"><div class="row"><b>Oldest pending tickets</b><button class="go" onclick="show('Service')">Open Service</button></div><table><tr><th>Ticket</th><th>Customer</th><th>SLA</th><th>Engineer</th><th>Days pending</th></tr>${o.slice(0, 5).map(t => `<tr class="click" onclick="show('Service');edit(S.service.findIndex(x=>x.id=='${esc(t.id)}'))"><td>${esc(t.id)}</td><td>${esc(t.client)}</td><td>${esc(t.sla)}</td><td>${esc(t.engineer)}</td><td>${t.days}</td></tr>`).join('')}</table></div>`;
}

/* Maintenance: User Administration + Backup & Restore */
function downloadBackupJson() {
  const payload = { app: 'Aerotech Systems ERP', version: 'v2.2.0', exportedAt: new Date().toISOString(), exportedBy: actorLabel(), data: S };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `aerotech_erp_backup_${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  S.backups.unshift({ id: 'BKP-' + Date.now().toString().slice(-6), at: new Date().toISOString(), by: actorLabel(), type: 'JSON Download' });
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  show('Maintenance');
}

function createSnapshot() {
  S.backups.unshift({ id: 'SNP-' + Date.now().toString().slice(-6), at: new Date().toISOString(), by: actorLabel(), type: 'Local Snapshot' });
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  show('Maintenance');
}

async function restoreBackupFile(e) {
  const file = e.target.files?.[0];
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    const data = parsed.data && parsed.data.invoices ? parsed.data : parsed;
    if (!data || !Array.isArray(data.invoices)) throw new Error('Invalid backup structure');
    if (!Array.isArray(data.users) || !data.users.length) data.users = JSON.parse(JSON.stringify(DEFAULT_USERS));
    if (!Array.isArray(data.backups)) data.backups = [];
    data.backups.unshift({ id: 'RST-' + Date.now().toString().slice(-6), at: new Date().toISOString(), by: actorLabel(), type: 'Restored: ' + file.name });
    S = data;
    localStorage.setItem(KEY, JSON.stringify(S));
    alert('Backup restored successfully.');
    show('Maintenance');
  } catch (err) {
    alert('Restore failed: ' + err.message);
  }
  e.target.value = '';
}

function resetToSeed() {
  if (!confirm('Reset all ERP records to default seed data? (Your user accounts will be kept.)')) return;
  const keepUsers = S.users;
  S = JSON.parse(JSON.stringify(SEED));
  S.users = keepUsers;
  S.backups = [{ id: 'RST-SEED', at: new Date().toISOString(), by: actorLabel(), type: 'Reset to Seed' }];
  localStorage.setItem(KEY, JSON.stringify(S));
  show('Maintenance');
}

function openUserModal(idx) {
  if (currentUser?.role !== 'Admin') return alert('Admin role required.');
  const u = idx < 0 ? { userId: '', name: '', role: 'Viewer', active: true, modules: ROLE_PERMS.Viewer } : S.users[idx];
  const mods = Array.isArray(u.modules) ? u.modules : (ROLE_PERMS[u.role] || ROLE_PERMS.Viewer);
  d.innerHTML = `<div class="tk">
    <div class="tkh"><span><b>${idx < 0 ? 'Add User' : 'Edit User'}</b></span><button type="button" class="go alt" onclick="d.close()">Close</button></div>
    <form onsubmit="saveUser(event, ${idx})">
      <div class="tkg">
        <label>User ID<input name="userId" required value="${esc(u.userId)}" ${idx >= 0 ? 'readonly' : ''}></label>
        <label>Full Name<input name="name" required value="${esc(u.name)}"></label>
        <label>Role
          <select name="role" onchange="applyRolePreset(this.value)">
            ${Object.keys(ROLE_PERMS).map(r => `<option ${u.role === r ? 'selected' : ''}>${r}</option>`).join('')}
          </select>
        </label>
        <label>Status
          <select name="active">
            <option value="true" ${u.active !== false ? 'selected' : ''}>Active</option>
            <option value="false" ${u.active === false ? 'selected' : ''}>Inactive</option>
          </select>
        </label>
        <label>${idx < 0 ? 'Password' : 'New Password (leave blank to keep)'}<input name="password" type="password" ${idx < 0 ? 'required' : ''}></label>
      </div>
      <b>Module Permissions</b>
      <div class="role-grid" id="mod-checks">
        ${ALL_MODULES.map(m => `<label><input type="checkbox" name="mod" value="${esc(m)}" ${mods.includes(m) ? 'checked' : ''}> ${esc(m)}</label>`).join('')}
      </div>
      <p id="u-msg" class="err" role="alert"></p>
      <button type="submit" class="go">Save User</button>
    </form>
  </div>`;
  d.showModal();
}

function applyRolePreset(role) {
  const preset = ROLE_PERMS[role] || ROLE_PERMS.Viewer;
  d.querySelectorAll('input[name="mod"]').forEach(cb => { cb.checked = preset.includes(cb.value); });
}

async function saveUser(e, idx) {
  e.preventDefault();
  const fd = new FormData(e.target);
  const uid = String(fd.get('userId') || '').trim().toLowerCase();
  const name = String(fd.get('name') || '').trim();
  const role = String(fd.get('role') || 'Viewer');
  const active = fd.get('active') === 'true';
  const pw = String(fd.get('password') || '');
  const modules = [...d.querySelectorAll('input[name="mod"]:checked')].map(cb => cb.value);
  const msg = document.getElementById('u-msg');
  if (idx < 0 && S.users.some(x => x.userId.toLowerCase() === uid)) {
    if (msg) msg.textContent = 'User ID already exists.';
    return;
  }
  const existing = idx >= 0 ? S.users[idx] : null;
  const passHash = pw ? await sha256(pw) : existing.passHash;
  const rec = {
    userId: idx >= 0 ? existing.userId : uid,
    name,
    role,
    active,
    modules,
    passHash,
    updatedBy: actorLabel(),
    updatedAt: new Date().toISOString()
  };
  if (idx < 0) S.users.push(rec); else S.users[idx] = rec;
  localStorage.setItem(KEY, JSON.stringify(S));
  if (currentUser && currentUser.userId.toLowerCase() === rec.userId.toLowerCase()) {
    currentUser = { userId: rec.userId, name: rec.name, role: rec.role, modules: rec.modules };
    sessionStorage.setItem(AUTH_KEY, JSON.stringify(currentUser));
  }
  d.close();
  show('Maintenance');
}

function maintenanceView() {
  const isAdmin = currentUser?.role === 'Admin';
  const tabs = `<div class="tabs">
    <button class="${maintTab === 'Users' ? 'on' : ''}" onclick="maintTab='Users';show('Maintenance')">User Administration</button>
    <button class="${maintTab === 'Backup' ? 'on' : ''}" onclick="maintTab='Backup';show('Maintenance')">Backup &amp; Restore</button>
  </div>`;
  if (!isAdmin) {
    return tabs + `<div class="notice-banner">Restricted: Maintenance (User Administration &amp; Backup) requires the <b>Admin</b> role. Current role: <b>${esc(currentUser?.role || '')}</b>.</div>`;
  }
  if (maintTab === 'Users') {
    return tabs + `<div class="card">
      <div class="row"><b>Users &amp; Role-Based Access</b><button class="go" onclick="openUserModal(-1)">+ Add User</button></div>
      <table>
        <tr><th>User ID</th><th>Name</th><th>Role</th><th>Allowed Modules</th><th>Status</th><th>Actions</th></tr>
        ${S.users.map((u, i) => `<tr>
          <td><b>${esc(u.userId)}</b></td>
          <td>${esc(u.name)}</td>
          <td>${esc(u.role)}</td>
          <td>${esc((u.modules || ROLE_PERMS[u.role] || []).join(', '))}</td>
          <td>${pill(u.active !== false ? 'Active' : 'Inactive')}</td>
          <td><button class="go alt" onclick="openUserModal(${i})">Edit</button></td>
        </tr>`).join('')}
      </table>
    </div>`;
  }
  return tabs + `<div class="duo">
    <div class="card">
      <b>Backup ERP Data</b>
      <p class="audit-note">Download a full JSON backup or record a local snapshot.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">
        <button class="go" onclick="downloadBackupJson()">Download JSON Backup</button>
        <button class="go alt" onclick="createSnapshot()">Record Snapshot</button>
      </div>
    </div>
    <div class="card">
      <b>Restore or Reset</b>
      <p class="audit-note">Restore from a previously exported JSON backup file.</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:12px">
        <input type="file" accept=".json,application/json" onchange="restoreBackupFile(event)">
        <button class="go danger" onclick="resetToSeed()">Reset to Seed</button>
      </div>
    </div>
  </div>
  <div class="card" style="margin-top:16px">
    <b>Backup Log</b>
    <table>
      <tr><th>ID</th><th>Timestamp</th><th>Type</th><th>By</th></tr>
      ${S.backups.map(b => `<tr><td>${esc(b.id)}</td><td>${esc(b.at)}</td><td>${esc(b.type)}</td><td>${esc(b.by)}</td></tr>`).join('') || '<tr><td colspan="4">No backups recorded yet.</td></tr>'}
    </table>
  </div>`;
}

function table(p) {
  const [k, c] = M[p], cols = c.split(' '), q = document.getElementById('q').value.trim().toLowerCase();
  const groupName = GROUPS.find(g => g[1].includes(p))?.[0] || 'Overview';
  const writable = canWriteModule(groupName);
  const rows = S[k].map((r, i) => [r, i]).filter(([r]) => JSON.stringify(r).toLowerCase().includes(q) && (k != 'service' || (f == 'All' || kind(r) == f) && (!pick || pick.ids.includes(r.id))));
  const G = GROUPS.find(g => g[1].includes(p));
  return `${G[1].length > 1 ? `<div class="tabs">${G[1].map(x => `<button class="${x == p ? 'on' : ''}" onclick="show('${x}')">${x}</button>`).join('')}</div>` : ''}${!writable ? `<div class="notice-banner">Read-only access for role <b>${esc(currentUser.role)}</b>.</div>` : ''}<div class="card"><div class="row"><b>${p}</b><span>${k == 'service' ? '<button class="go alt" onclick="exportTickets()">Export to Excel</button> ' : ''}<button class="go" ${writable ? '' : 'disabled'} onclick="edit(-1)">Create New</button></span></div><table><tr>${cols.map(x => `<th>${label(x)}</th>`).join('')}<th>Actions</th></tr>${rows.map(([r, i]) => `<tr>${cols.map((x, n) => `<td>${!n ? `<button class="id" onclick="${DOC.includes(k) ? 'view' : 'edit'}(${i})">${esc(r[x])}</button>` : x == 'total' ? inr(total(r)) : /amount|salary|rate/.test(x) ? inr(r[x]) : /status|stage|attendance/.test(x) ? pill(r[x]) : esc(r[x] || '-')}</td>`).join('')}<td><button class="go alt" ${writable ? '' : 'disabled'} onclick="edit(${i})">Edit</button>${DOC.includes(k) ? ` <button class="go" onclick="view(${i})">Print</button>` : ''}</td></tr>`).join('')}</table></div>`;
}

function body() {
  if (cur === 'Maintenance') return maintenanceView();
  if (cur == 'Overview') {
    const r0 = n => '₹' + Math.round(n).toLocaleString('en-IN'), I = S.invoices, sum = (a, fn) => a.reduce((s, x) => s + fn(x), 0);
    const rev = sum(I, base), all = sum(I, total), gst = all - rev, pen = sum(I.filter(i => i.status != 'Paid'), total), ex = sum(S.expenses, e => e.amount), net = rev - ex, pc = all ? Math.round(pen / all * 100) : 0, mx = Math.max(1, rev, pen, ex);
    return `<div class="cards">${[['Taxable Revenue', rev, `Across ${I.length} tax invoices`, '#0b63b8', 'Tax Invoices'], ['Pending Receivable', pen, 'Unpaid & overdue incl. IGST', '#d97706', 'Tax Invoices'], ['GST Collected', gst, 'Output IGST liability', '#0f766e', 'Tax Invoices'], ['Operating Expenses', ex, `${S.expenses.length} ledger entries`, '#dc2626', 'Expenses'], ['Net Margin', net, 'Revenue minus expenses', '#1e293b', 'Overview']].map(([a, v, s, c, p]) => `<button style="border-top-color:${c}" onclick="show('${p}')"><em>${a}</em><strong>${r0(v)}</strong><span>${s}</span></button>`).join('')}</div><div class="duo"><div class="panel"><b>Financial Breakdown (SVG)</b>${[['Revenue', rev, '#0b63b8,#38bdf8'], ['Receivable', pen, '#d97706,#facc15'], ['Expenses', ex, '#dc2626,#fb7185']].map(([a, v, g]) => `<div class="br click" onclick="show('${a == 'Expenses' ? 'Expenses' : 'Tax Invoices'}')"><span>${a}</span><div><i style="width:${v / mx * 100}%;background:linear-gradient(90deg,${g})"></i></div><b>${r0(v)}</b></div>`).join('')}</div><div class="panel share click" onclick="show('Tax Invoices')"><svg width="118" height="118" viewBox="0 0 118 118"><circle cx="59" cy="59" r="50" fill="none" stroke="#e2e8f0" stroke-width="17"/><circle cx="59" cy="59" r="50" fill="none" stroke="#d97706" stroke-width="17" pathLength="100" stroke-dasharray="${pc} 100" transform="rotate(-90 59 59)"/><text x="59" y="66" text-anchor="middle" font-size="19" font-weight="700">${pc}%</text></svg><div><b>Pending Receivable Share</b><p>Share of total invoiced value currently awaiting customer settlement.</p><strong>Pending: ${r0(pen)}</strong></div></div></div>${analytics()}`;
  }
  if (cur != 'Service') return table(cur);
  const n = x => S.service.filter(t => x == 'All' || kind(t) == x).length;
  return `${pick ? `<p><b>${esc(pick.label)}</b> <button class="go alt" onclick="pick=null;show(cur)">Show all tickets</button></p>` : ''}<div class="k">${['All', 'Critical Open', 'Standard Open', 'Closed'].map(x => `<button class="${f == x ? 'on' : ''}" onclick="pick=null;f='${x}';show(cur)">${x}<b>${n(x)}</b></button>`).join('')}</div><div class="g">${[[true, '4h Critical', '#dc2626'], [false, '24h Standard', '#2563eb']].map(([c, name, col]) => { const a = S.service.filter(t => crit(t) == c), o = a.filter(t => t.status != 'Closed').length, z = a.length - o, m = Math.max(1, o, z, S.service.length - a.length); return `<div class="card"><b>${name}</b> &middot; Open: ${o} &middot; Closed: ${z}<div class="bars"><i style="height:${o / m * 100}%;background:${col}"></i><i style="height:${z / m * 100}%;background:#64748b"></i></div></div>`; }).join('')}</div>` + table(cur);
}

const SUB = { Overview: 'Receivables, expenses and service analytics', Maintenance: 'User administration, role permissions and backup' };
const DOC = ['invoices', 'challans', 'pos'];
const GROUPS = [
  ['Overview', ['Overview']],
  ['Sales', ['Sales Orders', 'Purchase Orders', 'Customers']],
  ['Accounts', ['Tax Invoices', 'Delivery Challans', 'Expenses']],
  ['Inventory / SKUs', ['Inventory / SKUs']],
  ['Service', ['Service']],
  ['Human Resource', ['Human Resource']],
  ['Maintenance', ['Maintenance']]
];

function show(p) {
  if (!currentUser) return syncGate();
  const g = GROUPS.find(g => g[1].includes(p)) || GROUPS[0];
  if (!canAccessGroup(g[0])) {
    p = 'Overview';
  }
  cur = p;
  const activeG = GROUPS.find(g => g[1].includes(p)) || GROUPS[0];
  t.textContent = activeG[0];
  st.textContent = SUB[p] || (activeG[1].length > 1 ? p : '');
  v.innerHTML = body();
  document.getElementById('n').innerHTML = GROUPS
    .filter(([a]) => canAccessGroup(a))
    .map(([a, l]) => `<button class="${a == activeG[0] ? 'on' : ''}" onclick="pick=null;show('${l[0]}')">${a}</button>`)
    .join('');
  renderAuthBar();
}

const today = '25-Dec-26';
function nextId(k) { const m = S[k].map(r => String(r.id ?? r.code).match(/^(.*?)(\d+)$/)).filter(Boolean); if (!m.length) return ''; const [, p, n] = m[m.length - 1]; return p + String(Math.max(...m.filter(x => x[1] == p).map(x => +x[2])) + 1).padStart(n.length, '0'); }
const NAMES = { service: { id: 'Ticket No', client: 'Customer (Customer DB)', engineer: 'Owner', date: 'Opened Date', notes: 'Summary' } };
const CUST = ['customer', 'buyerName', 'issuedTo', 'client'];
const META_FIELDS = ['file', 'fileName', 'items', 'sample', 'createdBy', 'createdAt', 'updatedBy', 'updatedAt'];
function fields(k) { if (k == 'service') return 'id client sla engineer status date notes'.split(' '); return Object.keys(SEED[k][0]).filter(a => !META_FIELDS.includes(a) && !(LC[k] && (LC[k].some(c => c[0] == a) || k == 'sales' && a == 'amount'))); }
function blank(k) { const r = {}; for (const a of fields(k)) r[a] = typeof SEED[k][0][a] == 'number' ? 0 : ''; r[k == 'skus' ? 'code' : 'id'] = k == 'pos' ? '' : nextId(k); for (const a of ['date', 'dated', 'orderDate', 'ackDate', 'deliveryNoteDate']) if (a in r) r[a] = today; const def = { qty: k == 'invoices' ? 1 : r.qty, igstRate: 18, unit: 'NO.', copyType: 'ORIGINAL FOR RECIPIENT', signatory: 'Sanjai Kumar Vishwakarma', engineer: 'Sanjai', sla: '4h Critical', preparedBy: 'Swati', checkedBy: 'Swati' }; for (const a in def) if (a in r) r[a] = def[a]; return r; }

function edit(i) {
  const activeG = GROUPS.find(g => g[1].includes(cur))?.[0] || 'Overview';
  if (!canWriteModule(activeG)) return alert('Your role does not have write permission for this module.');
  const k = M[cur][0], r = i < 0 ? blank(k) : S[k][i], N = NAMES[k] || {};
  const opts = { sla: ['4h Critical', '24h Standard'], status: k == 'invoices' ? ['Pending', 'Paid'] : k == 'challans' ? ['Pending', 'Delivered'] : ['Open', 'Closed'] };
  let grid = '', wide = '';
  for (const a of fields(k)) {
    const b = r[a] ?? '', l = N[a] || label(a);
    if (/notes|description|particulars|address|buyerAddress/i.test(a)) wide += `<label>${l}<textarea name="${a}" rows="3">${esc(b)}</textarea></label>`;
    else if (opts[a] || (CUST.includes(a) && k != 'customers')) { const o = opts[a] || S.customers.map(c => c.name); grid += `<label>${l}<select name="${a}" ${CUST.includes(a) ? 'onchange="fill(this)"' : ''}>${[...new Set([b || o[0], ...o])].map(x => `<option ${x == b ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></label>`; }
    else grid += `<label>${l}<input name="${a}" ${typeof SEED[k][0][a] == 'number' ? 'type="number" step="any"' : ''} ${a == 'id' || a == 'code' ? 'required' : ''} value="${esc(b)}"></label>`;
  }
  if (k == 'pos') grid += `<label>Attach customer PO (PDF/JPEG, max 1.5 MB)<input type="file" id="att" accept=".pdf,.jpg,.jpeg,application/pdf,image/jpeg">${r.fileName ? `<small>Attached: ${esc(r.fileName)}</small>` : ''}</label>`;
  const what = { service: 'Service Ticket', pos: 'Purchase Order', sales: 'Sales Order', hr: 'Employee', invoices: 'Tax Invoice', challans: 'Delivery Challan', customers: 'Customer', skus: 'SKU', expenses: 'Expense' }[k];
  const auditBox = (r.createdBy || r.updatedBy)
    ? `<div class="audit-box">Created by: <b>${esc(r.createdBy || '-')}</b> (${esc(r.createdAt || '-')}) &bull; Last modified by: <b>${esc(r.updatedBy || '-')}</b> (${esc(r.updatedAt || '-')})</div>`
    : `<div class="audit-box">Will be recorded under: <b>${esc(actorLabel())}</b></div>`;
  d.innerHTML = `<div class="tk"><div class="tkh"><span><img src="${LOGO}" alt="" height="48"> <b>${i < 0 ? 'Create' : 'Edit'} ${what}</b></span><button type="button" class="go alt" onclick="d.close()">Close</button></div><form onsubmit="save(event,${i})"><div class="tkg">${grid}</div>${wide}${LC[k] ? `<h4>Line items</h4><div id="lines">${(i < 0 ? [{ invoices: { hsn: '85444992', qty: 1, unit: 'NO.' }, challans: { qty: '01 Nos.', remarks: 'For Sale' }, sales: { qty: 1 } }[k]] : lines(k, r)).map(l => row(k, l)).join('')}</div><p><button type="button" class="go alt" onclick="addLine('${k}')">+ Add line item</button></p>` : ''}${auditBox}<p id="msg" class="err" role="alert"></p><button class="go">Save ${what.replace('Service ', '')}</button></form></div>`;
  if (i < 0) { const s = d.querySelector('select[onchange]'); if (s) fill(s); }
  d.showModal();
}

function fill(s) { const c = S.customers.find(c => c.name == s.value), f = s.form.elements; if (!c) return; for (const [a, x] of [['buyerAddress', c.address], ['buyerGstin', c.gstin], ['buyerState', c.state], ['address', c.address], ['gstin', c.gstin], ['stateCode', (c.state || '').replace(/\D/g, '')]]) if (f[a]) f[a].value = x; }

async function save(e, i) {
  e.preventDefault();
  const activeG = GROUPS.find(g => g[1].includes(cur))?.[0] || 'Overview';
  if (!canWriteModule(activeG)) return alert('Your role does not have write permission for this module.');
  const form = e.target, k = M[cur][0], key = k == 'skus' ? 'code' : 'id', r = { ...(i < 0 ? blank(k) : S[k][i]) };
  for (const el of form.elements) if (el.name) r[el.name] = typeof SEED[k][0][el.name] == 'number' ? Number(el.value) : el.value.trim();
  if (LC[k]) {
    r.items = [...form.querySelectorAll('.ln')].map(w => Object.fromEntries(LC[k].map(([c, , num]) => { const x = w.querySelector(`[data-c=${c}]`).value.trim(); return [c, num ? Number(x) : x]; })));
    const join = c => r.items.map(l => l[c]).join('; ');
    if (k == 'invoices') r.description = join('description');
    if (k == 'challans') { r.particulars = join('particulars'); r.qty = join('qty'); r.remarks = join('remarks'); }
    if (k == 'sales') { r.item = join('item'); r.amount = r.items.reduce((s, l) => s + l.qty * l.rate, 0); }
  }
  const msgEl = document.getElementById('msg');
  if (S[k].some((x, j) => j != i && x[key] == r[key])) { if (msgEl) msgEl.textContent = 'That number already exists.'; return; }
  const file = form.querySelector('#att')?.files[0];
  if (file) {
    if (!/pdf|jpeg/.test(file.type) || file.size > 1.5e6) { if (msgEl) msgEl.textContent = 'Choose a PDF or JPEG under 1.5 MB.'; return; }
    r.file = await new Promise(ok => { const x = new FileReader(); x.onload = () => ok(x.result); x.readAsDataURL(file); });
    r.fileName = file.name;
  }
  const now = new Date().toISOString();
  const actor = actorLabel();
  if (i < 0) { r.createdBy = actor; r.createdAt = now; }
  r.updatedBy = actor;
  r.updatedAt = now;
  if (i < 0) { S[k].push(r); f = 'All'; } else S[k][i] = r;
  let ok = true;
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (x) { ok = false; }
  d.close();
  show(cur);
  if (!ok) { d.innerHTML = '<p>Saved for this visit only. Browser storage is full or blocked.</p><button class="go" onclick="d.close()">OK</button>'; d.showModal(); }
}

let oldTitle = '';
window.onbeforeprint = () => { const x = d.open && d.querySelector('.paper h3'); if (!x) return; document.getElementById('pa').innerHTML = d.innerHTML; oldTitle = document.title; document.title = x.textContent; };
window.onafterprint = () => { document.getElementById('pa').innerHTML = ''; if (oldTitle) document.title = oldTitle; };
function printDoc() { if (window.self === window.top) window.print(); else document.getElementById('pm').textContent = 'Open the deployed URL directly and press Print.'; }

function words(n) {
  const a = ' One Two Three Four Five Six Seven Eight Nine Ten Eleven Twelve Thirteen Fourteen Fifteen Sixteen Seventeen Eighteen Nineteen'.split(' '), b = '  Twenty Thirty Forty Fifty Sixty Seventy Eighty Ninety'.split(' ');
  const w = n => n < 20 ? a[n] : n < 100 ? b[n / 10 | 0] + (n % 10 ? ' ' + a[n % 10] : '') : n < 1000 ? a[n / 100 | 0] + ' Hundred' + (n % 100 ? ' ' + w(n % 100) : '') : n < 1e5 ? w(n / 1000 | 0) + ' Thousand' + (n % 1000 ? ' ' + w(n % 1000) : '') : n < 1e7 ? w(n / 1e5 | 0) + ' Lakh' + (n % 1e5 ? ' ' + w(n % 1e5) : '') : w(n / 1e7 | 0) + ' Crore' + (n % 1e7 ? ' ' + w(n % 1e7) : '');
  const r = Math.floor(Math.round(n * 100) / 100), p = Math.round(n * 100) % 100;
  return 'Indian Rupees ' + (w(r) || 'Zero') + (p ? ' and ' + w(p) + ' paise' : '') + ' Only';
}

const amt = n => Number(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const mark = r => r.sample ? '<p class="smp">SAMPLE RECORD: not a real document</p>' : '';

function invoice(r, copy) {
  const L = lines('invoices', r), tax = base(r) * r.igstRate / 100, f = (a, b) => `<td><small>${a}</small><br><b>${esc(b || '')}</b>&nbsp;</td>`;
  const party = (h, n, a) => `<small>${h}</small><br><b>${esc(n)}</b><br>${esc(a)}<br>GSTIN/UIN : ${esc(r.buyerGstin)}<br>State Name : ${esc(r.buyerState)}`;
  const hs = {};
  L.forEach(l => { hs[l.hsn] = (hs[l.hsn] || 0) + l.qty * l.rate * (1 - r.discPct / 100); });
  return `<section class="copy">${mark(r)}<div class="top"><img src="${LOGO}" alt="AerotechSystems" height="60"><h3>Tax Invoice</h3><i>(${copy})</i><b>e-Invoice</b></div>
<div class="irn"><div>IRN : <b>${esc(r.irn)}</b><br>Ack No. : <b>${esc(r.ackNo)}</b><br>Ack Date : <b>${esc(r.ackDate)}</b></div><div class="qr">QR code</div></div>
<div class="half"><div><p><b>AEROTECH SYSTEMS PVT. LTD.</b><br>FLAT NO.18, GROUND FLOOR<br>6 DEVIKA TOWER. NEHRU PLACE<br>NEW DELHI-110019<br>Phone No:011-46536777<br>GSTIN/UIN: 07AAMCA6859L1ZY<br>State Name : Delhi, Code : 07<br>CIN: U74140DL2014PTC267940<br>E-Mail : info@aerotechsystems.in</p><p>${party('Consignee (Ship to)', r.consigneeName || r.buyerName, r.consigneeAddress || r.buyerAddress)}</p><p>${party('Buyer (Bill to)', r.buyerName, r.buyerAddress)}</p></div>
<table><tr><td><small>Invoice No.</small><br><b>${esc(r.id)}</b><br><small>e-Way Bill No.</small> <b>${esc(r.ewayBill)}</b></td>${f('Dated', r.dated)}</tr><tr>${f('Delivery Note', r.deliveryNote)}${f('Mode/Terms of Payment', r.paymentTerms)}</tr><tr>${f('Reference No. &amp; Date.', r.referenceNo)}${f('Other References', r.otherReferences)}</tr><tr>${f("Buyer's Order No.", r.buyerOrderNo)}${f('Dated', r.orderDate)}</tr><tr>${f('Dispatch Doc No.', r.dispatchDocNo || r.deliveryNote)}${f('Delivery Note Date', r.deliveryNoteDate)}</tr><tr>${f('Dispatched through', r.dispatchedThrough)}${f('Destination', r.destination)}</tr><tr><td colspan="2" style="height:70px"><small>Terms of Delivery</small><br>${esc(r.termsOfDelivery)}</td></tr></table></div>
<table class="goods"><tr><th>Sl No.</th><th>Description of Goods</th><th>HSN/SAC</th><th>Quantity</th><th>Rate</th><th>per</th><th>Disc. %</th><th>Amount</th></tr>${L.map((l, n) => `<tr><td>${n + 1}</td><td><b>${esc(l.description).replace(/\n/g, '<br>')}</b></td><td>${esc(l.hsn)}</td><td><b>${esc(l.qty)} ${esc(l.unit)}</b></td><td>${amt(l.rate)}</td><td>${esc(l.unit)}</td><td>${r.discPct || ''}</td><td><b>${amt(l.qty * l.rate * (1 - r.discPct / 100))}</b></td></tr>`).join('')}
<tr class="fill"><td></td><td align="right"><b><i>IGST</i></b></td><td></td><td></td><td>${esc(r.igstRate)}</td><td>%</td><td></td><td><b>${amt(tax)}</b></td></tr><tr><td></td><td align="right">Total</td><td></td><td><b>${L.reduce((s, l) => s + l.qty, 0)} ${esc(L[0].unit)}</b></td><td></td><td></td><td></td><td><b>₹ ${amt(total(r))}</b></td></tr></table>
<div class="box"><small>Amount Chargeable (in words)</small><i style="float:right">E. &amp; O.E</i><br><b>${words(total(r))}</b></div>
<table><tr><th>HSN/SAC</th><th>Taxable Value</th><th>IGST Rate</th><th>IGST Amount</th><th>Total Tax Amount</th></tr>${Object.entries(hs).map(([c, x]) => `<tr><td>${esc(c)}</td><td>${amt(x)}</td><td>${esc(r.igstRate)}%</td><td>${amt(x * r.igstRate / 100)}</td><td>${amt(x * r.igstRate / 100)}</td></tr>`).join('')}<tr><th>Total</th><th>${amt(base(r))}</th><th></th><th>${amt(tax)}</th><th>${amt(tax)}</th></tr></table>
<div class="box">Tax Amount (in words) : <b>${words(tax)}</b><br>Company's PAN : <b>AAMCA6859L</b></div>
<div class="half"><div><u>Declaration</u><br>We declare that this invoice shows the actual price of the goods described and that all particulars are true and correct.</div><div class="sign"><b>for AEROTECH SYSTEMS PVT. LTD.</b><br><br><br>Authorised Signatory</div></div><p class="c">This is a Computer Generated Invoice</p></section>`;
}

function challan(r) {
  const L = lines('challans', r);
  return `<section class="copy ch">${mark(r)}<div class="top"><img src="${LOGO}" alt="AerotechSystems" height="80"><div class="brandr"><b>AEROTECH<span>SYSTEMS</span></b><br>Simplifying Communication</div></div>
<h3><u><i>DELIVERY CHALLAN</i></u></h3><h2><i>AEROTECH SYSTEMS PVT.LTD.</i></h2><p class="c"><i>Flat No- 18, Ground floor, Pragati Devika Tower, Nehru Place, New Delhi-<br>110019, Ph. No: 011-46536777 E-mail: Info@aerotechsystems.in</i></p>
<div class="top"><b>CHALLAN NO: ${esc(r.id)}</b><b>DATE: ${esc(r.date)}</b></div><p><b><i>ISSUED TO: ${esc(r.issuedTo)}<br>ADDRESS: ${esc(r.address)}<br>State Code-${esc(r.stateCode)}<br>GSTIN- ${esc(r.gstin)}</i></b></p><div class="top"><span>Name of Carrier : ${esc(r.carrier)}</span><span>PO No: ${esc(r.poNo)}</span></div>
<table class="goods"><tr><th>S. No.</th><th>PARTICULARS</th><th>QTY.</th><th>REMARKS</th></tr>${L.map((l, n) => `<tr${n == L.length - 1 ? ' class="fill"' : ''}><td>${n + 1}</td><td>${esc(l.particulars)}</td><td>${esc(l.qty)}</td><td>${esc(l.remarks)}</td></tr>`).join('')}</table>
<div class="box"><i>RECEIVED THE ABOVE-MENTIONED ITEMS IN WORKING/CONDITION</i><br><br><br><div class="top"><span>Receiver’s Signature</span><span>COMPANY STAMP</span><span>Date: ${esc(r.date)}</span></div></div>
<table><tr><td><i>Mode of Dispatch<br>By Courier/ By Hand<br>Dkt. No. – <b>${esc(String(r.docketNo).replace(/^Dkt\. No\. - /, ''))}</b></i></td><td><i>Freight: To PAY/PAID -- ${esc(r.freight)}</i></td><td><i>INSURANCE ${esc(r.insurance)}</i></td></tr></table>
<div class="box" style="min-height:120px"><div class="top"><i>Prepared By: ${esc(r.preparedBy)}</i><i>Checked By: ${esc(r.checkedBy)}</i><i>For AEROTECH SYSTEMS (P) LTD.</i></div><p style="text-align:right;margin-top:80px"><i>Signature</i></p></div></section>`;
}

function view(i) {
  const k = M[cur][0], r = S[k][i];
  const body = k == 'invoices' ? invoice(r, 'ORIGINAL FOR RECIPIENT') + invoice(r, 'DUPLICATE FOR TRANSPORTER') : k == 'challans' ? challan(r) : `<section class="copy"><div class="top"><img src="${LOGO}" alt="AerotechSystems" height="80"><h3>PURCHASE ORDER</h3></div><table><tr><td>PO No: <b>${esc(r.id)}</b></td><td>Vendor: ${esc(r.vendor)}</td><td>Status: ${esc(r.status)}</td></tr><tr><td colspan="2">${esc(r.item)}</td><td>${inr(r.amount)}</td></tr></table>${r.file ? (r.file.startsWith('data:image') ? `<img src="${r.file}" alt="Customer PO" style="max-width:100%">` : `<p>Attached PDF: ${esc(r.fileName)}</p>`) : ''}</section>`;
  d.innerHTML = `<div class="paper">${body}</div><p class="noprint"><button class="go" onclick="printDoc()">Print</button> <button class="go alt" onclick="d.close()">Close</button></p><p class="noprint" id="pm"></p>`;
  d.showModal();
}

syncGate();
