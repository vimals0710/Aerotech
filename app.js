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
const DEFAULT_USERS = [];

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
  return currentUser ? currentUser.userId : 'Unknown';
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
  // Sign out a session whose account has since been deactivated or removed.
  if (currentUser && !S.users.some(u => u.userId.toLowerCase() === currentUser.userId.toLowerCase() && u.active !== false)) {
    currentUser = null;
    sessionStorage.removeItem(AUTH_KEY);
  }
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
  'Sales Orders': ['sales', 'id date customer poNo item amount advance stage updatedBy'],
  'Employees': ['hr', 'id name role department joiningDate status leavingDate salary phone updatedBy'],
  Service: ['service', 'id date client category asset notes engineer openSince status updatedBy'],
  'Purchase Orders': ['pos', 'id vendor item amount status updatedBy'],
  'Inventory / SKUs': ['skus', 'code category make model uom stock serial hsn rate cost updatedBy'],
  Expenses: ['expenses', 'id category vendor amount date project updatedBy']
};
const label = k => k.replace(/([A-Z])/g, ' $1').replace(/^./, c => c.toUpperCase());
const pill = r => `<span class="pill ${/closed|resolved|paid|delivered|won|present|active/i.test(r) ? 'ok' : /open|pending|inactive/i.test(r) ? 'warn' : ''}">${esc(r)}</span>`;
const crit = t => /major|critical|4h/i.test(t.category || t.sla || '');
const kind = t => isDone(t.status) ? 'Closed' : crit(t) ? 'Critical Open' : 'Standard Open';
const age = s => Math.max(0, Math.round((Date.now() - Date.parse(s)) / 864e5 - 0.5)) || 0;

/* Service calls: field order matches the company's service register. */
const SF = [['id','Service Call ID'],['date','Date','date'],['loggedTime','Logged Time','time'],['customerId','Customer ID'],['client','Customer Name'],['dateAttend','Date Attend','date'],['timeAttend','Time Attend','time'],['dateClosed','Date Closed','date'],['timeClosed','Time Closed','time'],['openSince','Open Since'],['category','Call Category'],['serviceType','Service Type'],['priority','Priority'],['asset','Service Product'],['received','Complaint Received'],['loggedBy','Call Log By Person'],['status','Status'],['escalation','Escalation'],['expectedClosure','Expected Closure Date','date'],['report','Report'],['location','Location'],['city','City'],['notes','Problem','area'],['responsible','Engineer Responsible'],['engineer','Engineer Deputed'],['userStatus','User Status'],['material','Material Description','area'],['workDone','Work Done','area'],['supportBy','Support By'],['pendingReason','Pending Reason','area'],['remarks','Remarks','area']];
const pad = n => String(n).padStart(2, '0');
const isoToday = () => { const n = new Date(); return `${n.getFullYear()}-${pad(n.getMonth() + 1)}-${pad(n.getDate())}`; };
const nowTime = () => new Date().toTimeString().slice(0, 8);
const toIso = s => { const m = String(s || '').match(/^(\d\d)-([A-Za-z]{3})-(\d\d)$/); return m ? `20${m[3]}-${pad('JanFebMarAprMayJunJulAugSepOctNovDec'.indexOf(m[2]) / 3 + 1)}-${m[1]}` : (s || ''); };
const dmy = s => String(s || '').replace(/^(\d{4})-(\d\d)-(\d\d)$/, '$3-$2-$1');
const openSince = t => { if (!t.date) return ''; const end = isDone(t.status) && t.dateClosed ? t.dateClosed : isoToday(); const n = Math.max(0, Math.round((Date.parse(end) - Date.parse(t.date)) / 864e5)) || 0; return `${n} day${n == 1 ? '' : 's'}`; };
const custId = name => { const i = S.customers.findIndex(c => c.name == name); return i < 0 ? '' : String(i + 1).padStart(4, '0'); };
function migrateService(data) {
  if (!Array.isArray(data.projects)) data.projects = [];
  for (const t of data.service) {
    t.date = toIso(t.date);
    if (!t.priority) t.priority = /critical|4h/i.test(t.sla || '') ? 'Critical' : /major/i.test(t.category || '') ? 'High' : 'Medium';
    if (t.category === undefined) { t.category = /4h|critical/i.test(t.sla || '') ? 'Major' : 'Minor'; t.customerId = custId(t.client); }
  }
}
function nextCallId() {
  const y = String(new Date().getFullYear());
  const used = S.service.map(t => String(t.id)).filter(x => x.startsWith(y) && /^\d{8}$/.test(x)).map(x => +x.slice(4));
  return y + String(Math.max(0, ...used) + 1).padStart(4, '0');
}
function linkCustomer(el) {
  const f = el.form.elements;
  if (el.name == 'client') f.customerId.value = custId(el.value);
  else { const c = S.customers[Number(el.value) - 1]; if (c) f.client.value = c.name; }
}
function serviceForm(i) {
  const t = i < 0 ? { id: nextCallId(), date: isoToday(), loggedTime: nowTime(), category: 'Major', priority: 'Medium', status: 'Open', loggedBy: currentUser?.name || '' } : S.service[i];
  const choices = { category: ['Major', 'Minor'], status: STATUSES, priority: PRIORITIES };
  const suggest = { client: S.customers.map(c => c.name), asset: ['CCTV', 'Networking', 'Access Control', 'EPABX'], received: ['Mobile', 'Email', 'Phone'], userStatus: ['Ready', 'Not Ready'], supportBy: ['Remote', 'Onsite'] };
  const control = ([k, l, type]) => {
    const val = t[k] ?? '';
    if (k == 'openSince') return `<label>${l}<input value="${esc(openSince(t))}" readonly></label>`;
    if (choices[k]) return `<label>${l}<select name="${k}">${choices[k].map(o => `<option ${o == val ? 'selected' : ''}>${o}</option>`).join('')}</select></label>`;
    if (k == 'serviceType') return `<div style="font-size:12px;color:var(--muted)">${l}<div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:8px">${['Warranty', 'AMC', 'Project'].map(o => `<label style="flex-direction:row;align-items:center;gap:6px;color:var(--text)"><input type="radio" name="${k}" value="${o}" required ${o == val ? 'checked' : ''}>${o}</label>`).join('')}</div></div>`;
    if (k == 'escalation') { const on = !!val && !/^(no|none|nil|-)$/i.test(String(val).trim()); return `<label>${l}<input type="checkbox" name="${k}" value="${esc(on ? val : 'Yes')}" ${on ? 'checked' : ''} style="width:22px;height:22px;align-self:flex-start"></label>`; }
    if (type == 'area') return `<label>${l}<textarea name="${k}" rows="2">${esc(val)}</textarea></label>`;
    const link = k == 'client' || k == 'customerId' ? 'onchange="linkCustomer(this)"' : '';
    return `<label>${l}<input name="${k}" type="${type || 'text'}" ${type == 'time' ? 'step="1"' : ''} ${k == 'id' ? 'required' : ''} ${suggest[k] ? `list="dl-${k}"` : ''} ${link} value="${esc(val)}">${suggest[k] ? `<datalist id="dl-${k}">${suggest[k].map(o => `<option value="${esc(o)}">`).join('')}</datalist>` : ''}</label>`;
  };
  d.innerHTML = `<div class="tk sf"><div class="tkh"><span><img src="${LOGO}" alt="" height="48"> <b>${i < 0 ? 'Create' : 'Edit'} Service Call</b></span><button type="button" class="go alt" onclick="d.close()">Close</button></div><form onsubmit="save(event,${i})">${[['Call & Customer','id','client'],['Visit & Closure','dateAttend','openSince'],['Classification','category','expectedClosure'],['Site & Problem','report','notes'],['Assignment & Work','responsible','remarks']].map(([title, from, to]) => `<section class="sf-sec"><h4>${title}</h4><div class="tkg">${SF.slice(SF.findIndex(x => x[0] == from), SF.findIndex(x => x[0] == to) + 1).map(control).join('')}</div></section>`).join('')}<div class="audit-box">${i < 0 ? `Will be recorded under: <b>${esc(actorLabel())}</b>` : `Created by: <b>${esc(t.createdBy || '-')}</b> &bull; Last modified by: <b>${esc(t.updatedBy || '-')}</b>`}</div><p id="msg" class="err" role="alert"></p><button class="go">Save Call</button></form></div>`;
  d.showModal();
}

/* Service call dashboard */
const STATUSES = ['Open', 'Assigned', 'In Progress', 'Waiting for Customer', 'Waiting for Spares', 'On Hold', 'Resolved', 'Closed', 'Cancelled'];
const PRIORITIES = ['Critical', 'High', 'Medium', 'Low'];
const isDone = s => s == 'Closed' || s == 'Resolved' || s == 'Cancelled';
let dashFrom = isoToday().slice(0, 8) + '01', dashTo = isoToday(), dashLists = [];
function serviceTabs() {
  return `<div class="tabs">${[['Service', 'Call Register'], ['Service Dashboard', 'Service Dashboard'], ['Projects', 'Project Tracking'], ['Project Dashboard', 'Project Dashboard']].map(([p, n]) => `<button class="${cur == p ? 'on' : ''}" onclick="pick=null;pFilter=null;show('${p}')">${n}</button>`).join('')}</div>`;
}
function dashDrill(i) { pick = dashLists[i]; f = 'All'; document.getElementById('q').value = ''; show('Service'); }
function serviceDashboard() {
  const all = S.service, open = all.filter(t => !isDone(t.status)), today = isoToday();
  const inPeriod = x => x && x >= dashFrom && x <= dashTo;
  const overdue = t => !!t.expectedClosure && t.expectedClosure < today;
  const escalated = t => !!t.escalation && !/^(no|none|nil|-)$/i.test(t.escalation.trim());
  const days = t => parseInt(openSince(t), 10) || 0;
  dashLists = [];
  const drill = (label, list) => { dashLists.push({ label, ids: list.map(t => t.id) }); return `onclick="dashDrill(${dashLists.length - 1})"`; };
  const od = open.filter(overdue), es = open.filter(escalated), cr = open.filter(t => t.priority == 'Critical'), sp = open.filter(t => t.status == 'Waiting for Spares');
  const noDate = open.filter(t => !t.expectedClosure);
  const level = od.length || cr.length ? 'bad' : es.length || sp.length || noDate.length ? 'warn' : 'good';
  const verdict = { bad: 'Action needed', warn: 'Watch closely', good: 'On track' }[level];
  const card = (name, list, hint, tone) => `<button class="kc ${list.length ? tone : 'good'}" ${drill(name, list)}><span>${name}</span><strong>${list.length}</strong><small>${hint}</small></button>`;
  const bars = (title, groups, color) => { const m = Math.max(1, ...groups.map(g => g[1].length)); return `<div class="panel"><b>${title}</b>${groups.length ? groups.map(([n, l]) => `<button class="hb-row ${l.length ? '' : 'zero'}" ${drill(title + ': ' + n, l)}><span>${esc(n)}</span><i><em style="width:${l.length / m * 100}%;background:${color(n)}"></em></i><b>${l.length}</b></button>`).join('') : '<p class="key">No open calls.</p>'}</div>`; };
  const rank = t => (overdue(t) ? 0 : 100) + (escalated(t) ? 0 : 10) + PRIORITIES.indexOf(t.priority);
  const list = [...open].sort((a, b) => rank(a) - rank(b) || days(b) - days(a)).slice(0, 10);
  const engineers = [...new Set(open.map(t => t.engineer || t.responsible || 'Unassigned'))].map(e => [e, open.filter(t => (t.engineer || t.responsible || 'Unassigned') == e)]).sort((a, b) => b[1].length - a[1].length);
  const colors = { Critical: '#b91c1c', High: '#ea580c', Medium: '#d97706', Low: '#64748b' };
  return `<div class="dash">
  <div class="dhead"><div><h2>Service Call Dashboard</h2><p>Aerotech Systems Private Limited &middot; position as of ${dmy(today)}</p></div><span class="verdict ${level}">${verdict}</span></div>
  <p class="headline"><b>${open.length}</b> calls open: <b>${od.length}</b> overdue, <b>${es.length}</b> escalated, <b>${cr.length}</b> critical.${noDate.length ? ` <span>${noDate.length} have no expected closure date, so they cannot show as overdue.</span>` : ''}</p>
  <h3>Needs attention now</h3>
  <div class="kcs">${card('Overdue', od, 'Past expected closure', 'bad')}${card('Critical', cr, 'Open critical priority', 'bad')}${card('Escalated', es, 'Open and escalated', 'warn')}${card('Waiting for Spares', sp, 'Blocked on material', 'warn')}</div>
  <div class="dhead sub"><h3>Activity</h3><div class="period"><label>From<input type="date" value="${dashFrom}" onchange="dashFrom=this.value;show(cur)"></label><label>To<input type="date" value="${dashTo}" onchange="dashTo=this.value;show(cur)"></label></div></div>
  <div class="kcs three">${[['Calls Logged', all.filter(t => inPeriod(t.date)), 'In selected period'], ['Calls Closed', all.filter(t => t.status == 'Closed' && inPeriod(t.dateClosed)), 'In selected period'], ['Currently Open', open, 'All dates']].map(([n, l, h]) => `<button class="kc" ${drill(n, l)}><span>${n}</span><strong>${l.length}</strong><small>${h}</small></button>`).join('')}</div>
  <div class="duo">${bars('Open calls by priority', PRIORITIES.map(p => [p, open.filter(t => t.priority == p)]), n => colors[n])}${bars('All calls by status', STATUSES.map(s => [s, all.filter(t => t.status == s)]), () => '#1f2973')}${bars('Open calls by engineer', engineers, () => '#388e3c')}</div>
  <div class="panel act"><b>Calls to act on first</b><div style="overflow-x:auto"><table><tr><th>Call ID</th><th>Customer</th><th>Problem</th><th>Engineer</th><th>Priority</th><th>Status</th><th>Days open</th></tr>${list.map(t => `<tr class="click ${overdue(t) ? 'late' : ''}" onclick="show('Service');edit(${all.indexOf(t)})"><td>${esc(t.id)}</td><td>${esc(t.client)}</td><td>${esc(t.notes)}</td><td>${esc(t.engineer || t.responsible || 'Unassigned')}</td><td><span class="tag" style="background:${colors[t.priority]}">${esc(t.priority)}</span></td><td>${esc(t.status)}${overdue(t) ? ' &middot; <b>Overdue</b>' : ''}${escalated(t) ? ' &middot; <b>Escalated</b>' : ''}</td><td>${days(t)}</td></tr>`).join('') || '<tr><td colspan="7">No open calls.</td></tr>'}</table></div></div>
  <div class="review"><b>Management Review</b> Review overdue and escalated calls daily. Confirm engineer ownership, customer dependencies, spare requirements and committed closure dates. Update the register after every action.</div></div>`;
}

/* Project work tracking */
const PSTATUS = ['Not Started', 'In Progress', 'On Hold', 'Completed', 'Cancelled'];
const PF = [['id','Project ID'],['name','Project Name'],['client','Customer Name'],['location','Location'],['poNo','Customer PO No'],['manager','Project Manager'],['team','Engineers / Team'],['startDate','Start Date','date'],['targetDate','Target Date','date'],['completedDate','Completed Date','date'],['status','Status'],['priority','Priority'],['progress','Progress %','number'],['stage','Work Done / Current Stage','area'],['blocker','Pending Reason / Blocker','area'],['nextAction','Next Action','area'],['remarks','Remarks','area']];
const pOpen = p => p.status != 'Completed' && p.status != 'Cancelled';
const pDays = p => Math.round((Date.parse(p.targetDate) - Date.parse(isoToday())) / 864e5);
// One health rule drives the dashboard, the list and the export.
function health(p) {
  if (p.status == 'Completed') return ['Completed', 'good'];
  if (p.status == 'Cancelled') return ['Cancelled', 'off'];
  if (p.targetDate && pDays(p) < 0) return ['Delayed', 'bad'];
  if (p.status == 'On Hold') return ['On Hold', 'warn'];
  if (!p.targetDate) return ['No target date', 'warn'];
  if (pDays(p) <= 14 && Number(p.progress) < 75) return ['At Risk', 'warn'];
  return ['On Track', 'good'];
}
const due = p => !p.targetDate || !pOpen(p) ? '' : pDays(p) < 0 ? `${-pDays(p)} days late` : `${pDays(p)} days left`;
const bar = p => `<span class="prog"><em class="${health(p)[1]}" style="width:${Math.min(100, Math.max(0, Number(p.progress) || 0))}%"></em></span> ${Number(p.progress) || 0}%`;
const badge = p => `<span class="hl ${health(p)[1]}">${health(p)[0]}</span>`;
let pFilter = null;
function projectList() {
  const q = document.getElementById('q').value.trim().toLowerCase(), w = canWriteModule('Service');
  const rows = S.projects.map((p, i) => [p, i]).filter(([p]) => JSON.stringify(p).toLowerCase().includes(q) && (!pFilter || pFilter.ids.includes(p.id)));
  return `${pFilter ? `<p><b>${esc(pFilter.label)}</b> <button class="go alt" onclick="pFilter=null;show(cur)">Show all projects</button></p>` : ''}<div class="card"><div class="row"><b>Project Work Tracking</b><span><button class="go alt" onclick="exportProjects()">Export to Excel</button> <button class="go" ${w ? '' : 'disabled'} onclick="projectForm(-1)">Create New</button></span></div><div style="overflow-x:auto"><table><tr><th>Project ID</th><th>Project</th><th>Customer</th><th>Manager</th><th>Target Date</th><th>Progress</th><th>Status</th><th>Health</th></tr>${rows.map(([p, i]) => `<tr><td><button class="id" onclick="projectForm(${i})">${esc(p.id)}</button></td><td>${esc(p.name)}</td><td>${esc(p.client)}</td><td>${esc(p.manager)}</td><td>${dmy(p.targetDate)}</td><td>${bar(p)}</td><td>${esc(p.status)}</td><td>${badge(p)}</td></tr>`).join('') || '<tr><td colspan="8">No projects yet. Use Create New to add one.</td></tr>'}</table></div></div>`;
}
function projectForm(i) {
  if (!canWriteModule('Service')) return alert('Your role does not have write permission for this module.');
  const next = Math.max(0, ...S.projects.map(p => +String(p.id).replace(/\D/g, '') || 0)) + 1;
  const p = i < 0 ? { id: 'PRJ-' + String(next).padStart(4, '0'), startDate: isoToday(), status: 'Not Started', priority: 'Medium', progress: 0 } : S.projects[i];
  const opts = { status: PSTATUS, priority: PRIORITIES };
  const control = ([k, l, type]) => {
    const val = p[k] ?? '';
    if (opts[k]) return `<label>${l}<select name="${k}">${opts[k].map(o => `<option ${o == val ? 'selected' : ''}>${o}</option>`).join('')}</select></label>`;
    if (type == 'area') return `<label>${l}<textarea name="${k}" rows="2">${esc(val)}</textarea></label>`;
    return `<label>${l}<input name="${k}" type="${type || 'text'}" ${type == 'number' ? 'min="0" max="100"' : ''} ${k == 'id' || k == 'name' ? 'required' : ''} ${k == 'client' ? 'list="dl-pc"' : ''} value="${esc(val)}"></label>`;
  };
  d.innerHTML = `<div class="tk"><div class="tkh"><span><img src="${LOGO}" alt="" height="48"> <b>${i < 0 ? 'Create' : 'Edit'} Project</b></span><button type="button" class="go alt" onclick="d.close()">Close</button></div><form onsubmit="saveProject(event,${i})"><div class="tkg">${PF.map(control).join('')}</div><datalist id="dl-pc">${S.customers.map(c => `<option value="${esc(c.name)}">`).join('')}</datalist><p id="msg" class="err" role="alert"></p><button class="go">Save Project</button></form></div>`;
  d.showModal();
}
function saveProject(e, i) {
  e.preventDefault();
  if (!canWriteModule('Service')) return;
  const r = { ...(i < 0 ? { createdBy: actorLabel() } : S.projects[i]), updatedBy: actorLabel() };
  for (const el of e.target.elements) if (el.name) r[el.name] = el.value.trim();
  const fail = m => { document.getElementById('msg').textContent = m; };
  if (S.projects.some((x, j) => j != i && x.id == r.id)) return fail('That Project ID already exists.');
  if (r.targetDate && r.startDate && r.targetDate < r.startDate) return fail('Target Date is before Start Date.');
  if (r.status == 'Completed') { r.progress = '100'; r.completedDate = r.completedDate || isoToday(); }
  if (i < 0) S.projects.push(r); else S.projects[i] = r;
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (x) { return fail('Could not save: browser storage is full or blocked.'); }
  d.close();
  show(cur);
}
async function exportProjects() {
  const cell = x => { let s = String(x ?? ''); if (/^[=+\-@]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
  const data = '\ufeff' + [[...PF.map(x => x[1]), 'Health'], ...S.projects.map(p => [...PF.map(([k, , t]) => t == 'date' ? dmy(p[k]) : p[k]), health(p)[0]])].map(r => r.map(cell).join(',')).join('\r\n');
  const filename = 'aerotech_projects.csv';
  if (window.claude?.use) { try { const dl = await window.claude.use('downloads'); if (dl) await dl.save({ filename, data }); } catch (e) {} return; }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([data], { type: 'text/csv' }));
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
let pLists = [];
function projectDrill(i) { pFilter = pLists[i]; document.getElementById('q').value = ''; show('Projects'); }
function projectDashboard() {
  const all = S.projects, open = all.filter(pOpen), by = h => all.filter(p => health(p)[0] == h);
  pLists = [];
  const go = (label, list) => { pLists.push({ label, ids: list.map(p => p.id) }); return `onclick="projectDrill(${pLists.length - 1})"`; };
  const late = by('Delayed'), risk = by('At Risk'), hold = by('On Hold'), nodate = by('No target date');
  const level = !all.length ? 'warn' : late.length ? 'bad' : risk.length || hold.length || nodate.length ? 'warn' : 'good';
  const card = (n, l, hint, tone) => `<button class="kc ${l.length ? tone : ''}" ${go(n, l)}><span>${n}</span><strong>${l.length}</strong><small>${hint}</small></button>`;
  const order = { bad: 0, warn: 1, good: 2 };
  const list = [...open].sort((a, b) => order[health(a)[1]] - order[health(b)[1]] || String(a.targetDate || '9999').localeCompare(b.targetDate || '9999'));
  return `<div class="dash"><div class="dhead"><div><h2>Project Status Dashboard</h2><p>Position as of ${dmy(isoToday())}</p></div><span class="verdict ${level}">${!all.length ? 'No projects yet' : { bad: 'Action needed', warn: 'Watch closely', good: 'On track' }[level]}</span></div>
  <p class="headline"><b>${open.length}</b> active projects: <b>${late.length}</b> delayed, <b>${risk.length}</b> at risk, <b>${hold.length}</b> on hold.</p>
  <div class="kcs">${card('Delayed', late, 'Past target date', 'bad')}${card('At Risk', risk, 'Due in 14 days, under 75%', 'warn')}${card('On Hold', hold, 'Waiting on something', 'warn')}${card('On Track', by('On Track'), 'Progressing as planned', 'good')}${card('Completed', by('Completed'), 'Finished', 'good')}</div>
  <h3>Active projects, most urgent first</h3><div class="pcards">${list.map(p => `<button class="pc ${health(p)[1]}" onclick="projectForm(${all.indexOf(p)})"><div class="dhead"><b>${esc(p.name)}</b>${badge(p)}</div><small>${esc(p.client || '-')} &middot; ${esc(p.manager || 'No manager')}</small><div>${bar(p)}</div><small>Expenses: <b>${inr(spent(p))}</b></small><small>Target ${dmy(p.targetDate) || 'not set'} ${due(p) ? '&middot; ' + due(p) : ''}</small>${p.blocker ? `<small><b>Blocker:</b> ${esc(p.blocker)}</small>` : ''}${p.nextAction ? `<small><b>Next:</b> ${esc(p.nextAction)}</small>` : ''}</button>`).join('') || '<p class="key">No active projects.</p>'}</div></div>`;
}

let pick = null, DR = [];

async function exportTickets() {
  const q = document.getElementById('q').value.trim().toLowerCase();
  const rows = S.service.filter(r => JSON.stringify(r).toLowerCase().includes(q) && (f == 'All' || kind(r) == f) && (!pick || pick.ids.includes(r.id)) && (!shownIds || shownIds.has(String(r.id))));
  const cell = x => { let s = String(x ?? ''); if (/^[=+\-@]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; };
  const data = '\ufeff' + [[...SF.map(x => x[1]), 'Created By', 'Updated By'], ...rows.map(t => [...SF.map(([k, , type]) => k == 'openSince' ? openSince(t) : type == 'date' ? dmy(t[k]) : t[k]), t.createdBy || '', t.updatedBy || ''])].map(r => r.map(cell).join(',')).join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([data], { type: 'text/csv' }));
  a.download = 'aerotech_service_tickets.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function drill(i) { pick = DR[i]; f = 'All'; show('Service'); }

function analytics() {
  DR = [];
  const o = S.service.filter(t => !isDone(t.status)).map(t => ({ ...t, days: age(t.date) })).sort((a, b) => b.days - a.days);
  const bars = (title, groups) => {
    const m = Math.max(1, ...groups.map(g => g[1].length));
    return `<div class="panel"><b>${title}</b>${groups.map(([n, l]) => {
      const c = l.filter(crit).length;
      DR.push({ label: title + ': ' + n, ids: l.map(t => t.id) });
      return `<div class="br click" onclick="drill(${DR.length - 1})"><span>${esc(n)}</span><div class="st"><i style="width:${c / m * 100}%;background:#dc2626"></i><i style="width:${(l.length - c) / m * 100}%;background:#2e3192"></i></div><b>${l.length}</b></div>`;
    }).join('')}<p class="key"><span style="color:#dc2626">■</span> Major &nbsp; <span style="color:#2e3192">■</span> Minor</p></div>`;
  };
  return `<h3 class="sec">Service analytics &middot; ${o.length} pending tickets</h3><div class="duo">${bars('Pending since (days)', [['0–3', 0, 3], ['4–7', 4, 7], ['8–15', 8, 15], ['Over 15', 16, 1e9]].map(([n, a, b]) => [n, o.filter(t => t.days >= a && t.days <= b)]))}${bars('Pending by engineer', [...new Set(o.map(t => t.engineer))].map(e => [e, o.filter(t => t.engineer == e)]))}</div><div class="card" style="margin-top:18px"><div class="row"><b>Oldest pending tickets</b><button class="go" onclick="show('Service')">Open Service</button></div><table><tr><th>Ticket</th><th>Customer</th><th>Category</th><th>Engineer</th><th>Days pending</th></tr>${o.slice(0, 5).map(t => `<tr class="click" onclick="show('Service');edit(S.service.findIndex(x=>x.id=='${esc(t.id)}'))"><td>${esc(t.id)}</td><td>${esc(t.client)}</td><td>${esc(t.category)}</td><td>${esc(t.engineer)}</td><td>${t.days}</td></tr>`).join('')}</table></div>`;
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
  const reason = idx >= 0 ? lockoutReason(idx, role, active) : '';
  if (reason || (!existing && !pw)) {
    if (msg) msg.textContent = reason || 'Enter a password for the new user.';
    return;
  }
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

// Returns a reason when a change would lock someone out of administration.
function lockoutReason(idx, role, active) {
  const u = S.users[idx];
  if (!u) return '';
  const self = currentUser && u.userId.toLowerCase() === currentUser.userId.toLowerCase();
  if (self && !active) return 'You cannot deactivate your own account.';
  const otherAdmin = S.users.some((x, i) => i !== idx && x.role === 'Admin' && x.active !== false);
  if (u.role === 'Admin' && u.active !== false && (role !== 'Admin' || !active) && !otherAdmin) return 'At least one active Admin is required.';
  return '';
}

function toggleUser(idx) {
  if (currentUser?.role !== 'Admin') return alert('Admin role required.');
  const u = S.users[idx];
  const active = u.active === false;
  const reason = lockoutReason(idx, u.role, active);
  if (reason) return alert(reason);
  if (!confirm(`${active ? 'Reactivate' : 'Deactivate'} user "${u.userId}"?`)) return;
  S.users[idx] = { ...u, active, updatedBy: actorLabel(), updatedAt: new Date().toISOString() };
  localStorage.setItem(KEY, JSON.stringify(S));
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
          <td><button class="go alt" onclick="openUserModal(${i})">Edit</button> <button class="go ${u.active !== false ? 'danger' : 'alt'}" onclick="toggleUser(${i})">${u.active !== false ? 'Deactivate' : 'Reactivate'}</button></td>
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
  const head = x => (k == 'sales' && SO_HEADS[x]) || (k == 'skus' && SKU_LABELS[x]) || (k == 'service' && SF.find(s => s[0] == x)?.[1]) || label(x);
  const rows = S[k].map((r, i) => [r, i]).filter(([r]) => JSON.stringify(r).toLowerCase().includes(q) && (k != 'service' || (f == 'All' || kind(r) == f) && (!pick || pick.ids.includes(r.id))));
  const G = GROUPS.find(g => g[1].includes(p));
  return `${G[1].length > 1 && G[0] != 'Service' ? `<div class="tabs">${G[1].map(x => `<button class="${x == p ? 'on' : ''}" onclick="show('${x}')">${x}</button>`).join('')}</div>` : ''}${!writable ? `<div class="notice-banner">Read-only access for role <b>${esc(currentUser.role)}</b>.</div>` : ''}<div class="card"><div class="row"><b>${p}</b><span>${k == 'service' ? '<button class="go alt" onclick="exportTickets()">Export to Excel</button> ' : ''}<button class="go" ${writable ? '' : 'disabled'} onclick="edit(-1)">Create New</button></span></div><div style="overflow-x:auto"><table><tr>${cols.map(x => `<th>${head(x)}</th>`).join('')}<th>Actions</th></tr>${rows.map(([r, i]) => `<tr>${cols.map((x, n) => `<td>${!n ? `<button class="id" onclick="${DOC.includes(k) ? 'view' : 'edit'}(${i})">${esc(r[x])}</button>` : x == 'cost' ? inr(r.cost) : x == 'advance' ? (r.advance ? inr(r.advance) : '-') : x == 'total' ? inr(total(r)) : x == 'openSince' ? openSince(r) : k == 'service' && x == 'date' ? dmy(r.date) : /amount|salary|rate/.test(x) ? inr(r[x]) : /status|stage|attendance/.test(x) ? pill(r[x]) : esc(r[x] || '-')}</td>`).join('')}<td><button class="go alt" ${writable ? '' : 'disabled'} onclick="edit(${i})">Edit</button>${DOC.includes(k) ? ` <button class="go" onclick="view(${i})">Print</button>` : ''}</td></tr>`).join('')}</table></div></div>`;
}

function body() {
  migrateService(S);
  if (cur === 'Maintenance') return maintenanceView();
  if (cur == 'Overview') {
    const r0 = n => '₹' + Math.round(n).toLocaleString('en-IN'), I = S.invoices, sum = (a, fn) => a.reduce((s, x) => s + fn(x), 0);
    const rev = sum(I, base), all = sum(I, total), gst = all - rev, pen = sum(I.filter(i => i.status != 'Paid'), total), ex = sum(S.expenses, e => e.amount), net = rev - ex, pc = all ? Math.round(pen / all * 100) : 0, mx = Math.max(1, rev, pen, ex);
    return `<div class="cards">${[['Taxable Revenue', rev, `Across ${I.length} tax invoices`, '#0b63b8', 'Tax Invoices'], ['Pending Receivable', pen, 'Unpaid & overdue incl. IGST', '#d97706', 'Tax Invoices'], ['GST Collected', gst, 'Output IGST liability', '#0f766e', 'Tax Invoices'], ['Operating Expenses', ex, `${S.expenses.length} ledger entries`, '#dc2626', 'Expenses'], ['Net Margin', net, 'Revenue minus expenses', '#1e293b', 'Overview']].map(([a, v, s, c, p]) => `<button style="border-top-color:${c}" onclick="show('${p}')"><em>${a}</em><strong>${r0(v)}</strong><span>${s}</span></button>`).join('')}</div><div class="duo"><div class="panel"><b>Financial Breakdown (SVG)</b>${[['Revenue', rev, '#0b63b8,#38bdf8'], ['Receivable', pen, '#d97706,#facc15'], ['Expenses', ex, '#dc2626,#fb7185']].map(([a, v, g]) => `<div class="br click" onclick="show('${a == 'Expenses' ? 'Expenses' : 'Tax Invoices'}')"><span>${a}</span><div><i style="width:${v / mx * 100}%;background:linear-gradient(90deg,${g})"></i></div><b>${r0(v)}</b></div>`).join('')}</div><div class="panel share click" onclick="show('Tax Invoices')"><svg width="118" height="118" viewBox="0 0 118 118"><circle cx="59" cy="59" r="50" fill="none" stroke="#e2e8f0" stroke-width="17"/><circle cx="59" cy="59" r="50" fill="none" stroke="#d97706" stroke-width="17" pathLength="100" stroke-dasharray="${pc} 100" transform="rotate(-90 59 59)"/><text x="59" y="66" text-anchor="middle" font-size="19" font-weight="700">${pc}%</text></svg><div><b>Pending Receivable Share</b><p>Share of total invoiced value currently awaiting customer settlement.</p><strong>Pending: ${r0(pen)}</strong></div></div></div>${analytics()}`;
  }
  if (cur == 'Service Dashboard') return serviceTabs() + serviceDashboard();
  if (cur == 'Projects') return serviceTabs() + projectList();
  if (cur == 'Project Dashboard') return serviceTabs() + projectDashboard();
  if (cur != 'Service') return table(cur);
  const n = x => S.service.filter(t => x == 'All' || kind(t) == x).length;
  return serviceTabs() + `${pick ? `<p><b>${esc(pick.label)}</b> <button class="go alt" onclick="pick=null;show(cur)">Show all tickets</button></p>` : ''}<div class="k">${['All', 'Critical Open', 'Standard Open', 'Closed'].map(x => `<button class="${f == x ? 'on' : ''}" onclick="pick=null;f='${x}';show(cur)">${x}<b>${n(x)}</b></button>`).join('')}</div><div class="g">${[[true, 'Major', '#dc2626'], [false, 'Minor', '#2563eb']].map(([c, name, col]) => { const a = S.service.filter(t => crit(t) == c), o = a.filter(t => !isDone(t.status)).length, z = a.length - o, m = Math.max(1, o, z, S.service.length - a.length); return `<div class="card"><b>${name}</b> &middot; Open: ${o} &middot; Closed: ${z}<div class="bars"><i style="height:${o / m * 100}%;background:${col}"></i><i style="height:${z / m * 100}%;background:#64748b"></i></div></div>`; }).join('')}</div>` + table(cur);
}

const SUB = { Overview: 'Receivables, expenses and service analytics', Maintenance: 'User administration, role permissions and backup' };
const DOC = ['invoices', 'challans', 'pos'];
const GROUPS = [
  ['Overview', ['Overview']],
  ['Sales', ['Sales Orders', 'Sales Order Register', 'Purchase Orders', 'Customers']],
  ['Accounts', ['Tax Invoices', 'Delivery Challans', 'Expenses']],
  ['Inventory / SKUs', ['Inventory / SKUs', 'Stock Report']],
  ['Service', ['Service', 'Service Dashboard', 'Projects', 'Project Dashboard']],
  ['Human Resource', ['Employees', 'Recruiting Pipeline', 'Recruitment Report']],
  ['Maintenance', ['Maintenance']]
];

function show(p) {
  if (!currentUser) return syncGate();
  const g = GROUPS.find(g => g[1].includes(p)) || GROUPS[0];
  if (!canAccessGroup(g[0])) {
    // Open the first page this user is allowed to see, never one they lack.
    p = (GROUPS.find(x => canAccessGroup(x[0])) || GROUPS[0])[1][0];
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
function nextId(k) { const m = (S[k].length ? S[k] : SEED[k]).map(r => String(r.id ?? r.code).match(/^(.*?)(\d+)$/)).filter(Boolean); if (!m.length) return ''; const [, p, n] = m[m.length - 1]; return p + String(Math.max(...m.filter(x => x[1] == p).map(x => +x[2])) + 1).padStart(n.length, '0'); }
const NAMES = { service: { id: 'Ticket No', client: 'Customer (Customer DB)', engineer: 'Owner', date: 'Opened Date', notes: 'Summary' } };
const CUST = ['customer', 'buyerName', 'issuedTo', 'client'];
const META_FIELDS = ['file', 'fileName', 'items', 'sample', 'createdBy', 'createdAt', 'updatedBy', 'updatedAt'];
function fields(k) { if (k == 'service') return 'id client sla engineer status date notes'.split(' '); return Object.keys(SEED[k][0]).filter(a => !META_FIELDS.includes(a) && !(LC[k] && (LC[k].some(c => c[0] == a) || k == 'sales' && a == 'amount'))); }
function blank(k) { const r = {}; for (const a of fields(k)) r[a] = typeof SEED[k][0][a] == 'number' ? 0 : ''; r[k == 'skus' ? 'code' : 'id'] = k == 'pos' ? '' : nextId(k); for (const a of ['date', 'dated', 'orderDate', 'ackDate', 'deliveryNoteDate']) if (a in r) r[a] = today; const def = { qty: k == 'invoices' ? 1 : r.qty, igstRate: 18, unit: 'NO.', copyType: 'ORIGINAL FOR RECIPIENT', signatory: 'Sanjai Kumar Vishwakarma', engineer: 'Sanjai', sla: '4h Critical', preparedBy: 'Swati', checkedBy: 'Swati' }; for (const a in def) if (a in r) r[a] = def[a]; return r; }

function edit(i) {
  const activeG = GROUPS.find(g => g[1].includes(cur))?.[0] || 'Overview';
  if (!canWriteModule(activeG)) return alert('Your role does not have write permission for this module.');
  if (cur == 'Service') return serviceForm(i);
  const k = M[cur][0], r = i < 0 ? blank(k) : S[k][i], N = NAMES[k] || {};
  const opts = { sla: ['4h Critical', '24h Standard'], status: k == 'hr' ? ['Active', 'Resigned'] : k == 'invoices' ? ['Pending', 'Paid'] : k == 'challans' ? ['Pending', 'Delivered'] : ['Open', 'Closed'] };
  let grid = '', wide = '';
  for (const a of fields(k)) {
    const b = r[a] ?? '', l = N[a] || label(a);
    if (/notes|description|particulars|address|buyerAddress/i.test(a)) wide += `<label>${l}<textarea name="${a}" rows="3">${esc(b)}</textarea></label>`;
    else if (a == 'project') grid += `<label>Link to Project<select name="project"><option value="">Not linked</option>${S.projects.map(p => `<option value="${esc(p.id)}" ${p.id == b ? 'selected' : ''}>${esc(p.id)} - ${esc(p.name)}</option>`).join('')}</select></label>`;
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
  for (const el of form.elements) if (el.name && (el.type != 'radio' || el.checked)) r[el.name] = el.type == 'checkbox' ? (el.checked ? el.value : '') : typeof SEED[k][0][el.name] == 'number' ? Number(el.value) : el.value.trim();
  if (LC[k]) {
    r.items = [...form.querySelectorAll('.ln')].map(w => Object.fromEntries(LC[k].map(([c, , num]) => { const x = w.querySelector(`[data-c=${c}]`).value.trim(); return [c, num ? Number(x) : x]; })));
    const join = c => r.items.map(l => l[c]).join('; ');
    if (k == 'invoices') r.description = join('description');
    if (k == 'challans') { r.particulars = join('particulars'); r.qty = join('qty'); r.remarks = join('remarks'); }
    if (k == 'sales') { r.item = join('item'); r.amount = r.items.reduce((s, l) => s + l.qty * l.rate, 0); }
  }
  if (k == 'service' && (r.status == 'Closed' || r.status == 'Resolved')) { r.dateClosed = r.dateClosed || isoToday(); r.timeClosed = r.timeClosed || nowTime(); }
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

/* Column filters for the record tables (Service, Sales, Invoices and so on). */
const FILTERS = {};
let shownIds = null;
const DROPDOWN_COLS = /customer|vendor|buyer|category|engineer|status|updated|issued|department|role|attendance|project|make|uom/i;

function dateKey(s) {
  const m = String(s).trim().match(/^(\d{1,2})-(\d\d|[A-Za-z]{3})-(\d{2,4})$/);
  if (!m) return /^\d{4}-\d\d-\d\d$/.test(s) ? s : '';
  const month = isNaN(m[2]) ? 'janfebmaraprmayjunjulaugsepoctnovdec'.indexOf(m[2].toLowerCase()) / 3 + 1 : +m[2];
  const year = m[3].length == 2 ? '20' + m[3] : m[3];
  return `${year}-${String(month).padStart(2, '0')}-${m[1].padStart(2, '0')}`;
}

function addFilters() {
  shownIds = null;
  const tbl = M[cur] && cur != 'Projects' && v.querySelector('.card table');
  if (!tbl) return;
  const page = cur, saved = FILTERS[page] = FILTERS[page] || {};
  const header = tbl.rows[0], rows = [...tbl.rows].slice(1);
  const filterRow = document.createElement('tr');
  filterRow.className = 'filters';
  const count = document.createElement('p');
  count.className = 'key';
  const tests = [];

  const apply = () => {
    let shown = 0;
    shownIds = new Set();
    for (const row of rows) {
      const ok = tests.every(test => test(row));
      row.style.display = ok ? '' : 'none';
      if (ok) { shown++; shownIds.add(row.cells[0].textContent.trim()); }
    }
    count.textContent = `Showing ${shown} of ${rows.length}`;
  };
  const control = (cell, key, el, label) => {
    el.setAttribute('aria-label', label);
    el.value = saved[key] || '';
    el.oninput = () => { saved[key] = el.value; apply(); };
    cell.appendChild(el);
    return el;
  };
  const input = (type, placeholder) => Object.assign(document.createElement('input'), { type, placeholder });

  [...header.cells].forEach((th, n) => {
    const cell = document.createElement('th');
    filterRow.appendChild(cell);
    const name = th.textContent.trim();
    const text = row => (row.cells[n]?.textContent || '').trim();
    if (name == 'Actions') {
      const clear = Object.assign(document.createElement('button'), { type: 'button', className: 'go alt', textContent: 'Clear' });
      clear.onclick = () => { delete FILTERS[page]; show(page); };
      cell.appendChild(clear);
    } else if (/date|^dated$/i.test(name) && !/updated/i.test(name)) {
      const from = control(cell, n + 'from', input('date'), name + ' from');
      const to = control(cell, n + 'to', input('date'), name + ' to');
      tests.push(row => { const k = dateKey(text(row)); return (!from.value || (k && k >= from.value)) && (!to.value || (k && k <= to.value)); });
    } else if (/open since/i.test(name)) {
      const min = control(cell, n, input('number', 'Min days'), 'Minimum days open');
      tests.push(row => !min.value || parseInt(text(row), 10) >= +min.value);
    } else if (DROPDOWN_COLS.test(name)) {
      const select = document.createElement('select');
      select.add(new Option('All', ''));
      [...new Set(rows.map(text).filter(Boolean))].sort().forEach(x => select.add(new Option(x, x)));
      control(cell, n, select, name);
      tests.push(row => !select.value || text(row) == select.value);
    } else {
      const box = control(cell, n, input('search', 'Filter...'), name);
      tests.push(row => text(row).toLowerCase().includes(box.value.trim().toLowerCase()));
    }
  });

  header.after(filterRow);
  tbl.parentElement.before(count);
  apply();
}

Object.assign(SEED.expenses[0], { project: '' });

// Adds 5 sample projects and 5 sample expenses linked to them, once per browser.
function addDemoData() {
  if (S.demoAdded) return;
  S.demoAdded = true;
  S.projects = S.projects || [];
  const next = (list, prefix) => Math.max(0, ...list.map(r => String(r.id).startsWith(prefix) ? +String(r.id).slice(prefix.length) || 0 : 0)) + 1;
  const projectNo = next(S.projects, 'PRJ-'), expenseNo = next(S.expenses, 'EXP-');
  [
    ['Demo: Tower-A Cabling', 'In Progress', '2026-11-02', '2027-01-20', 60, 'Travel', 'Demo Cabs', 2500, '05-Dec-26'],
    ['Demo: CCTV Upgrade', 'In Progress', '2026-11-16', '2027-01-05', 40, 'Tools', 'Demo Hardware Store', 6800, '09-Dec-26'],
    ['Demo: Access Control Rollout', 'Not Started', '2027-01-04', '2027-02-28', 0, 'Courier', 'Demo Couriers', 950, '12-Dec-26'],
    ['Demo: Server Room Rack', 'On Hold', '2026-10-05', '2027-01-15', 30, 'Vehicle Fuel', 'Demo Fuel Station', 3200, '16-Dec-26'],
    ['Demo: Wi-Fi Coverage', 'Completed', '2026-09-07', '2026-12-10', 100, 'Stationery', 'Demo Stationers', 1200, '21-Dec-26']
  ].forEach(([name, status, startDate, targetDate, progress, category, vendor, amount, date], n) => {
    const id = 'PRJ-' + String(projectNo + n).padStart(4, '0');
    S.projects.push({ id, name, client: S.customers[n]?.name || 'Demo Customer', manager: 'Demo Manager', status, priority: 'Medium', startDate, targetDate, completedDate: status == 'Completed' ? targetDate : '', progress: String(progress) });
    S.expenses.push({ id: 'EXP-' + (expenseNo + n), category, vendor, amount, date, project: id });
  });
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
}

// The expense list stores the Project ID and shows the project name beside it.
function showProjectNames() {
  const tbl = cur == 'Expenses' && v.querySelector('.card table');
  if (!tbl) return;
  const n = [...tbl.rows[0].cells].findIndex(th => /project/i.test(th.textContent));
  for (const row of [...tbl.rows].slice(1)) {
    const p = S.projects.find(p => p.id == row.cells[n].textContent.trim());
    row.cells[n].textContent = p ? `${p.id} - ${p.name}` : '-';
  }
}

const linkedExpenses = p => S.expenses.filter(e => e.project == p.id);
const spent = p => linkedExpenses(p).reduce((sum, e) => sum + Number(e.amount || 0), 0);

// Adds an expense summary for every project, including completed ones.
const dashboardWithoutExpenses = projectDashboard;
projectDashboard = function () {
  const rows = [...S.projects].sort((a, b) => spent(b) - spent(a));
  const total = rows.reduce((sum, p) => sum + spent(p), 0);
  return dashboardWithoutExpenses() + `<div class="card" style="margin-top:16px"><b>Project Expenses &middot; Total ${inr(total)}</b><div style="overflow-x:auto"><table><tr><th>Project ID</th><th>Project</th><th>Status</th><th>Entries</th><th>Expense</th></tr>${rows.map(p => `<tr><td>${esc(p.id)}</td><td>${esc(p.name)}</td><td>${esc(p.status)}</td><td>${linkedExpenses(p).length}</td><td><b>${inr(spent(p))}</b></td></tr>`).join('')}</table></div></div>`;
};

/* Recruitment: candidate form, list and manager report. */
const STAGES = ['Screen', 'Interview Scheduled', 'Rejected'];
const FINALS = ['Offer Given', 'Offer Accepted', 'Offer Declined', 'Joined', 'Not Turned Up', 'Under Negotiation'];
const HAS_EDJ = ['Offer Given', 'Offer Accepted'];
const HR_PAGES = ['Employees', 'Recruiting Pipeline', 'Recruitment Report'];
const CAND_COLS = [['id', 'ID'], ['name', 'Candidate Name'], ['dob', 'DOB'], ['mobile', 'Mobile'], ['stage', 'Interview Stage'], ['interviewDate', 'Interview Date'], ['interviewTime', 'Time'], ['finalStatus', 'Final Status'], ['edj', 'Expected Joining'], ['feedback', 'Feedback'], ['updatedBy', 'Updated By']];
const report = { stage: '', finalStatus: '', from: '', to: '' };
const candidates = () => (Array.isArray(S.candidates) ? S.candidates : (S.candidates = []));

// CV files go in IndexedDB, which has far more room than localStorage.
function cvStore(mode, run) {
  return new Promise((done, fail) => {
    const open = indexedDB.open('aerotech_cv', 1);
    open.onupgradeneeded = () => open.result.createObjectStore('cv');
    open.onerror = () => fail(open.error);
    open.onsuccess = () => {
      const tx = open.result.transaction('cv', mode), req = run(tx.objectStore('cv'));
      tx.oncomplete = () => { open.result.close(); done(req.result); };
      tx.onerror = tx.onabort = () => { open.result.close(); fail(tx.error); };
    };
  });
}
async function downloadCv(id) {
  const r = candidates().find(x => x.id == id);
  const file = r?.cvKey && await cvStore('readonly', st => st.get(r.cvKey)).catch(() => null);
  if (!file) return alert('This CV is not stored on this device.');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file);
  a.download = r.cvName;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function candidateTable(list, actions) {
  const value = (r, k) => esc(['dob', 'interviewDate', 'edj'].includes(k) ? dmy(r[k]) : r[k]) || '-';
  return `<div style="overflow-x:auto"><table><tr>${CAND_COLS.map(c => `<th>${c[1]}</th>`).join('')}<th>CV</th>${actions ? '<th>Actions</th>' : ''}</tr>${list.map(r => `<tr>${CAND_COLS.map(([k]) => `<td>${k == 'id' && canWriteModule('Human Resource') ? `<button class="id" onclick="candidateForm('${esc(r.id)}')">${esc(r.id)}</button>` : value(r, k)}</td>`).join('')}<td>${r.cvKey ? `<button class="go alt" onclick="downloadCv('${esc(r.id)}')">Download</button>` : '-'}</td>${actions ? `<td><button class="go alt" onclick="candidateForm('${esc(r.id)}')">Edit</button></td>` : ''}</tr>`).join('') || `<tr><td colspan="${CAND_COLS.length + 2}">No candidates to show.</td></tr>`}</table></div>`;
}
const searched = () => { const q = document.getElementById('q').value.trim().toLowerCase(); return candidates().filter(r => JSON.stringify(r).toLowerCase().includes(q)); };

function candidateList() {
  const write = canWriteModule('Human Resource');
  return `<div class="card"><div class="row"><b>Candidates</b>${write ? '<button class="go" onclick="candidateForm()">Add Candidate</button>' : ''}</div>${candidateTable(searched(), write)}</div>`;
}

function reportRows() {
  return searched().filter(r => (!report.stage || r.stage == report.stage) && (!report.finalStatus || r.finalStatus == report.finalStatus)
    && (!report.from || r.interviewDate >= report.from) && (!report.to || (r.interviewDate && r.interviewDate <= report.to)));
}
function recruitmentReport() {
  const list = reportRows();
  const count = (k, x) => list.filter(r => r[k] == x).length;
  const tile = (name, n) => `<div class="stat"><em>${name}</em><strong>${n}</strong></div>`;
  const select = (k, name, options) => `<label>${name}<select onchange="report.${k}=this.value;show(cur)"><option value="">All</option>${options.map(x => `<option ${report[k] == x ? 'selected' : ''}>${x}</option>`).join('')}</select></label>`;
  const date = (k, name) => `<label>${name}<input type="date" value="${report[k]}" onchange="report.${k}=this.value;show(cur)"></label>`;
  return `<div class="chips">${select('stage', 'Interview Stage', STAGES)}${select('finalStatus', 'Final Status', FINALS)}${date('from', 'Interview From')}${date('to', 'Interview To')}<button class="go alt" onclick="Object.keys(report).forEach(k => report[k] = '');show(cur)">Clear</button></div>
    <div class="stats">${tile('Candidates', list.length)}${STAGES.map(x => tile(x, count('stage', x))).join('')}</div>
    <div class="stats">${FINALS.map(x => tile(x, count('finalStatus', x))).join('')}</div>
    <div class="card"><div class="row"><b>Candidate Details</b><button class="go alt" onclick="exportCandidates()">Export to Excel</button></div>${candidateTable(list, false)}</div>`;
}
function exportCandidates() {
  const cell = x => { let t = String(x ?? ''); if (/^[=+\-@]/.test(t)) t = "'" + t; return '"' + t.replace(/"/g, '""') + '"'; };
  const rows = [CAND_COLS.map(c => c[1]), ...reportRows().map(r => CAND_COLS.map(([k]) => r[k]))];
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.map(r => r.map(cell).join(',')).join('\r\n')], { type: 'text/csv' }));
  a.download = 'aerotech_recruitment_report.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function candidateForm(id) {
  if (!canWriteModule('Human Resource')) return;
  const old = candidates().find(x => x.id == id), r = old || { id: 'CAN-' + String(Math.max(0, ...candidates().map(x => +String(x.id).replace(/\D/g, '') || 0)) + 1).padStart(4, '0'), stage: 'Screen' };
  const field = (k, name, type, extra = '') => `<label>${name}<input name="${k}" type="${type}" value="${esc(r[k])}" ${extra}></label>`;
  const select = (k, name, options, blank) => `<label>${name}<select name="${k}">${blank ? '<option value="">Not decided</option>' : ''}${options.map(x => `<option ${r[k] == x ? 'selected' : ''}>${x}</option>`).join('')}</select></label>`;
  d.innerHTML = `<div class="tk sf"><div class="tkh"><span><img src="${LOGO}" alt="" height="48"> <b>${old ? 'Edit' : 'Add'} Candidate</b></span><button type="button" class="go alt" onclick="d.close()">Close</button></div>
    <form onsubmit="saveCandidate(event, '${esc(old?.id || '')}')" onchange="toggleEdj(this)">
    <div class="sf-sec"><h4>Candidate</h4><div class="tkg">${field('id', 'Candidate ID', 'text', 'required maxlength="30" pattern="[A-Za-z0-9\\/_\\-]+" title="Letters, numbers, - / _ only"')}${field('name', 'Candidate Name', 'text', 'required')}${field('dob', 'Date of Birth', 'date', `max="${isoToday()}"`)}${field('mobile', 'Mobile Number', 'tel', 'pattern="[0-9+ ()\\-]{7,20}"')}
      <label>Upload CV (PDF or Word, max 5 MB)<input type="file" name="cv" accept=".pdf,.doc,.docx">${r.cvName ? `<small>Current: ${esc(r.cvName)}</small>` : ''}</label></div></div>
    <div class="sf-sec"><h4>Interview</h4><div class="tkg">${select('stage', 'Interview Stage', STAGES)}${field('interviewDate', 'Interview Date', 'date')}${field('interviewTime', 'Interview Time', 'time')}
      <label>Candidate Feedback<textarea name="feedback" rows="3">${esc(r.feedback)}</textarea></label></div></div>
    <div class="sf-sec"><h4>Outcome</h4><div class="tkg">${select('finalStatus', 'Final Status', FINALS, true)}${field('edj', 'Expected Date of Joining (EDJ)', 'date')}</div></div>
    <p id="msg" class="err"></p><button class="go">Save Candidate</button></form></div>`;
  toggleEdj(d.querySelector('form'));
  if (old) addDelete('candidates', old);
  d.showModal();
}
function toggleEdj(form) { form.edj.parentElement.classList.toggle('hidden', !HAS_EDJ.includes(form.finalStatus.value)); }

async function saveCandidate(e, id) {
  e.preventDefault();
  if (!canWriteModule('Human Resource')) return;
  const data = new FormData(e.target), file = data.get('cv');
  data.delete('cv');
  const list = candidates(), old = list.find(x => x.id == id);
  const r = { ...old, ...Object.fromEntries(data), updatedBy: actorLabel(), updatedAt: new Date().toISOString() };
  if (!HAS_EDJ.includes(r.finalStatus)) r.edj = '';
  const fail = m => { document.getElementById('msg').textContent = m; };
  if (file?.size) {
    if (!/\.(pdf|docx?)$/i.test(file.name) || file.size > 5e6) return fail('Choose a PDF or Word file under 5 MB.');
    r.cvKey = r.cvKey || 'cv-' + Date.now();
    try { await cvStore('readwrite', st => st.put(file, r.cvKey)); } catch (x) { return fail('Could not store the CV in this browser.'); }
    r.cvName = file.name;
  }
  r.id = r.id.trim().toUpperCase();
  if (list.some(x => x !== old && String(x.id).toUpperCase() == r.id)) return fail('That Candidate ID already exists.');
  if (old) {
    const before = old.id;
    Object.assign(old, r);
    if (before != r.id) window.renameRecord?.('candidates', before, old);
  } else list.push({ ...r, createdBy: actorLabel() });
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (x) { return fail('Could not save: browser storage is full or blocked.'); }
  d.close();
  show(cur);
}

const bodyWithoutRecruiting = body;
body = function () {
  if (!HR_PAGES.includes(cur)) return bodyWithoutRecruiting();
  if (cur == 'Employees') return bodyWithoutRecruiting();
  const tabs = HR_PAGES.map(x => `<button class="${x == cur ? 'on' : ''}" onclick="show('${x}')">${x}</button>`).join('');
  return `<div class="tabs">${tabs}</div>${cur == 'Recruiting Pipeline' ? candidateList() : recruitmentReport()}`;
};

/* Inventory: SKU form and stock report. */
const SKU_LABELS = { code: 'Code', category: 'Category', make: 'Make', model: 'Model', uom: 'UOM', stock: 'Quantity', serial: 'Serial Number', hsn: 'HSN Code', rate: 'Unit Price', cost: 'Total Cost' };
const CATEGORIES = [['Bullet Camera', '#ffc000'], ['Dome Camera', '#00b050'], ['NVR', '#9dc3e6'], ['LED Monitor', '#00b0f0'], ['POE Switch', '#7030a0'], ['U6 Pro', '#92d050'], ['HDD 8 TB', '#f4b183'], ['HDD 10 TB', '#806000'], ['Talk Pro (Handset)', '#c55a11']];
// Opening stock from the company sheet: make, then quantities in the order of CATEGORIES.
const OPENING = [
  ['HIKVISION', 94, 128, 29, 10, 46], ['PRAMA', 28, 1153, 30], ['CP-PLUS', 1], ['DAHUA', 38, 62, 7], ['HONEYWELL', 3, 16],
  ['CISCO', 0, 0, 0, 0, 11], ['TP-LINK', 0, 0, 0, 0, 3], ['U6 PRO', 0, 0, 0, 0, 3, 10], ['LG', 0, 0, 0, 1], ['LENOVO THINK', 0, 0, 0, 7],
  ['DIGISOL', 0, 0, 0, 0, 6], ['HDD 8TB/10TB', 0, 0, 0, 0, 0, 0, 129, 20], ['TALK PRO LF-446', 0, 0, 0, 0, 0, 0, 0, 0, 8]
];

function prepareStock() {
  if (!S.stockLoaded) {
    S.stockLoaded = true;
    let no = Math.max(8543, ...S.skus.map(r => +String(r.code).replace(/\D/g, '') || 0));
    for (const [make, ...qty] of OPENING) qty.forEach((stock, i) => {
      if (stock) S.skus.push({ code: 'SKU-' + ++no, category: CATEGORIES[i][0], make, model: '', uom: 'Nos', stock, serial: '', hsn: '', rate: 0 });
    });
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  }
  for (const r of S.skus) {
    r.category ??= ''; r.make ??= ''; r.model ??= r.name || ''; r.uom ??= 'Nos'; r.serial ??= '';
    r.cost = Number(r.stock || 0) * Number(r.rate || 0);
  }
}

function skuForm(i) {
  if (i < 0 && !canWriteModule('Inventory / SKUs')) return;
  const r = i < 0 ? { code: nextId('skus'), uom: 'Nos', stock: 0, rate: 0, cost: 0 } : S.skus[i];
  const field = (name, extra = '') => `<label>${SKU_LABELS[name]}<input name="${name}" value="${esc(r[name])}" ${extra}></label>`;
  const suggest = (name, fixed) => field(name, `required list="sku-${name}"`) + `<datalist id="sku-${name}">${[...new Set([...fixed, ...S.skus.map(x => x[name])])].filter(Boolean).map(x => `<option value="${esc(x)}">`).join('')}</datalist>`;
  const number = 'type="number" min="0" step="any" required';
  d.innerHTML = `<div class="tk sf"><div class="tkh"><span><img src="${LOGO}" alt="" height="48"> <b>${i < 0 ? 'Create' : 'Edit'} SKU ${esc(r.code)}</b></span><button type="button" class="go alt" onclick="d.close()">Close</button></div>
    <form onsubmit="saveSku(event, ${i})" oninput="this.cost.value = +(this.stock.value * this.rate.value).toFixed(2)"><div class="sf-sec"><h4>Product</h4><div class="tkg">
    ${suggest('category', CATEGORIES.map(c => c[0]))}${suggest('make', OPENING.map(o => o[0]))}${field('model')}${field('serial')}</div></div><div class="sf-sec"><h4>Quantity and Price</h4><div class="tkg">
    <label>UOM<select name="uom">${['Nos', 'Meter', 'Box', 'Lot'].map(x => `<option ${x == r.uom ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
    ${field('stock', number)}${field('hsn')}${field('rate', number)}${field('cost', 'readonly')}</div></div>
    <div class="audit-box">Will be recorded under: <b>${esc(actorLabel())}</b></div>
    ${canWriteModule('Inventory / SKUs') ? '<button class="go">Save SKU</button>' : 'Read-only access.'}</form></div>`;
  d.showModal();
}

function saveSku(e, i) {
  e.preventDefault();
  if (!canWriteModule('Inventory / SKUs')) return;
  const v = Object.fromEntries([...new FormData(e.target)].map(([k, x]) => [k, x.trim()]));
  v.stock = Number(v.stock); v.rate = Number(v.rate); v.cost = v.stock * v.rate;
  v.name = [v.make, v.model].filter(Boolean).join(' ');
  const by = { updatedBy: actorLabel(), updatedAt: new Date().toISOString() };
  if (i < 0) S.skus.push({ code: nextId('skus'), createdBy: actorLabel(), ...v, ...by });
  else Object.assign(S.skus[i], v, by);
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (x) { alert('Could not save: browser storage is full or blocked.'); }
  d.close();
  show(cur);
}

const editWithoutSku = edit;
edit = function (i) { return cur == 'Inventory / SKUs' ? skuForm(i) : editWithoutSku(i); };

const stockPicked = new Set(); // ticked categories; empty means all
function pickCategory(box) {
  if (box.checked) stockPicked.add(box.value); else stockPicked.delete(box.value);
  const focus = box.value;
  show(cur);
  [...v.querySelectorAll('.chips input')].find(x => x.value == focus)?.focus();
}

function pickAllCategories(box) {
  stockPicked.clear();
  if (box.checked) stockMatrix().allCats.forEach(c => stockPicked.add(c));
  show(cur);
  v.querySelector('.chips input')?.focus();
}

// Quantity of each make (rows) in each category (columns).
function stockMatrix() {
  const items = S.skus.filter(r => r.category && r.make);
  const unique = list => [...new Map(list.filter(Boolean).map(x => [x.toLowerCase(), x])).values()];
  const same = (a, b) => a.toLowerCase() == b.toLowerCase();
  const allCats = unique([...CATEGORIES.map(c => c[0]), ...items.map(r => r.category)]);
  const cats = stockPicked.size ? allCats.filter(c => stockPicked.has(c)) : allCats;
  const makes = unique([...OPENING.map(o => o[0]), ...items.map(r => r.make)]).filter(m => items.some(r => same(r.make, m) && (!stockPicked.size || cats.some(c => same(r.category, c)))));
  const rows = makes.map(m => [m, ...cats.map(c => items.filter(r => same(r.make, m) && same(r.category, c)).reduce((n, r) => n + Number(r.stock || 0), 0))]);
  const totals = ['TOTAL', ...cats.map((c, i) => rows.reduce((n, row) => n + row[i + 1], 0))];
  return { allCats, cats, rows, totals, skipped: S.skus.length - items.length };
}

function stockReport() {
  const { allCats, cats, rows, totals, skipped } = stockMatrix();
  const sum = list => list.reduce((n, x) => n + x, 0);
  const grand = sum(totals.slice(1));
  const tile = (label, value) => `<div class="stat"><em>${label}</em><strong>${value.toLocaleString('en-IN')}</strong></div>`;
  const cell = n => `<td class="${n ? '' : 'nil'}">${n.toLocaleString('en-IN')}</td>`;
  const chips = `<div class="chips" role="group" aria-label="Filter by category"><b>Category</b><label><input type="checkbox" value="*" ${allCats.every(c => stockPicked.has(c)) ? 'checked' : ''} onchange="pickAllCategories(this)"> Select All</label>${allCats.map(c => `<label><input type="checkbox" value="${esc(c)}" ${stockPicked.has(c) ? 'checked' : ''} onchange="pickCategory(this)"> ${esc(c)}</label>`).join('')}<button type="button" class="go alt" ${stockPicked.size ? '' : 'disabled'} onclick="stockPicked.clear();show(cur)">Clear</button></div>`;
  return `${chips}<div class="stats">${tile('Total Units', grand)}${tile('Makes', rows.length)}${tile('Categories', cats.length)}</div>
    <div class="card"><div class="row"><b>Stock by Make and Category</b><button class="go alt" onclick="exportStock()">Export to Excel</button></div><div style="overflow-x:auto"><table class="stock"><tr><th>Product Name</th>${cats.map(c => `<th>${esc(c)}</th>`).join('')}<th>Total</th></tr>
    ${rows.map(([make, ...qty]) => `<tr><th>${esc(make)}</th>${qty.map(cell).join('')}<td class="sum">${sum(qty).toLocaleString('en-IN')}</td></tr>`).join('')}
    <tr class="total"><th>Total</th>${totals.slice(1).map(cell).join('')}<td>${grand.toLocaleString('en-IN')}</td></tr></table></div>
    ${skipped ? `<p class="key">${skipped} SKUs have no Category or Make, so they are not counted. Edit them in Inventory / SKUs to include them.</p>` : ''}</div>`;
}

async function exportStock() {
  const { cats, rows, totals } = stockMatrix();
  const cell = x => { let t = String(x); if (/^[=+\-@]/.test(t)) t = "'" + t; return '"' + t.replace(/"/g, '""') + '"'; };
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\ufeff' + [['PRODUCT NAME', ...cats], ...rows, totals].map(r => r.map(cell).join(',')).join('\r\n')], { type: 'text/csv' }));
  a.download = 'aerotech_stock_report.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

const bodyWithoutStock = body;
body = function () {
  if (cur != 'Stock Report') return bodyWithoutStock();
  const tabs = ['Inventory / SKUs', 'Stock Report'].map(x => `<button class="${x == cur ? 'on' : ''}" onclick="show('${x}')">${x}</button>`).join('');
  return `<div class="tabs">${tabs}</div>${stockReport()}`;
};

/* Employees: joining date, status and leaving date replace attendance. */
for (const r of SEED.hr) delete r.attendance;
Object.assign(SEED.hr[0], { joiningDate: '', status: 'Active', leavingDate: '' });
function prepareStaff() {
  for (const r of S.hr) {
    delete r.attendance;
    r.joiningDate ??= ''; r.status ||= 'Active'; r.leavingDate ??= '';
  }
}
function setupStaffForm() {
  const form = d.querySelector('form'), f = form?.elements;
  if (!f?.joiningDate) return;
  f.joiningDate.type = 'date';
  f.leavingDate.type = 'date';
  const toggle = () => {
    const resigned = f.status.value == 'Resigned';
    f.leavingDate.parentElement.classList.toggle('hidden', !resigned);
    f.leavingDate.required = resigned;
    if (!resigned) f.leavingDate.value = '';
  };
  f.status.onchange = toggle;
  toggle();
}

/* Delete button inside Edit, for Admins only. */
function addDelete(key, record) {
  if (currentUser?.role != 'Admin') return;
  const button = Object.assign(document.createElement('button'), { type: 'button', className: 'go danger', textContent: 'Delete' });
  button.style.margin = '0 0 16px';
  button.onclick = () => deleteRecord(key, record);
  d.querySelector('form').after(button);
}
function deleteRecord(key, record) {
  if (currentUser?.role != 'Admin') return alert('Only an Admin can delete entries.');
  const i = S[key].indexOf(record);
  if (i < 0 || !confirm(`Delete ${record.id || record.code}? This cannot be undone.`)) return;
  S[key].splice(i, 1);
  if (key == 'projects') S.expenses.forEach(x => { if (x.project == record.id) x.project = ''; });
  if (record.cvKey) cvStore('readwrite', st => st.delete(record.cvKey)).catch(() => {});
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (x) { alert('Could not save: browser storage is full or blocked.'); }
  d.close();
  pick = null;
  show(cur);
}

const editWithoutDelete = edit;
edit = function (i) {
  editWithoutDelete(i);
  if (!d.open || cur == 'Service') return;
  if (M[cur][0] == 'hr') setupStaffForm();
  if (i >= 0) addDelete(M[cur][0], S[M[cur][0]][i]);
};
const serviceFormWithoutDelete = serviceForm;
serviceForm = function (i) { serviceFormWithoutDelete(i); if (i >= 0) addDelete('service', S.service[i]); };
const projectFormWithoutDelete = projectForm;
projectForm = function (i) { projectFormWithoutDelete(i); if (i >= 0 && d.open) addDelete('projects', S.projects[i]); };

/* Sales Order entry form and register. */
const SO_HEADS = { id: 'SO Ref', date: 'PO Recv Date', poNo: 'PO No', item: 'Product', amount: 'Order Value', advance: 'Advance Received', stage: 'Status' };
// [key, label, type, required]
const SO_SECTIONS = [
  ['Customer and Purchase Order Details', [['sn', 'S/N', 'number', 1], ['date', 'PO Receiving Date', 'date', 1], ['customer', 'Customer', 'text', 1], ['address', 'Customer Address', 'area', 1], ['locations', 'Locations', 'area', 1], ['poNo', 'PO No', 'text', 1], ['poDate', 'PO Date', 'date', 1], ['item', 'Product', 'area', 1], ['amount', 'Order Value (INR)', 'number'], ['terms', 'Payment Terms', 'text', 1]]],
  ['PI, Advance and Delivery Milestones', [['piDate', 'PI Submission Date', 'date'], ['advance', 'Advance Amount Received (INR)', 'number'], ['advanceDate', 'Advance Payment Date', 'date'], ['deliveryDate', 'Delivery Date', 'date'], ['materialDate', 'Material Delivered Date', 'date']]],
  ['Project Execution, Billing and Closure', [['projectStart', 'Project Start Date', 'date'], ['projectEnd', 'Project Complete Date', 'date'], ['reportDate', 'Project Report Submission Date', 'date'], ['invoiceDate', 'Final Invoice Submission Date', 'date'], ['finalPayDate', 'Final Payment Date', 'date']]]
];
const SO_FIELDS = SO_SECTIONS.flatMap(x => x[1]);
const soStatus = r => r.finalPayDate ? 'Closed' : r.invoiceDate ? 'Pending Final Payment' : r.materialDate || r.projectStart ? 'Delivered / In Execution' : 'Open';
const soDate = x => { const k = dateKey(x || ''); return k ? new Date(k).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', timeZone: 'UTC' }).replace(/ /g, '-') : ''; };
const soValue = (r, [k, , type], n) => k == 'sn' ? r.sn || n + 1 : type == 'date' ? soDate(r[k]) : k == 'advance' || k == 'amount' ? (r[k] ? Number(r[k]).toLocaleString('en-IN') : '') : r[k] ?? '';

function soForm(i) {
  const write = canWriteModule('Sales');
  if (i < 0 && !write) return;
  const r = i < 0 ? { id: nextId('sales'), sn: S.sales.length + 1, date: isoToday() } : { sn: i + 1, ...S.sales[i] };
  const input = ([k, label, type, req]) => {
    const value = esc(type == 'date' ? dateKey(r[k] || '') : r[k]), must = req ? 'required' : '';
    const control = type == 'area' ? `<textarea name="${k}" rows="2" ${must}>${value}</textarea>`
      : `<input name="${k}" type="${type}" value="${value}" ${must} ${type == 'number' ? 'min="0" step="any"' : ''} ${k == 'customer' ? 'list="so-customers"' : ''}>`;
    return `<label>${label}${req ? ' *' : ''}${control}</label>`;
  };
  d.innerHTML = `<div class="tk sf"><div class="tkh"><span><img src="${LOGO}" alt="" height="48"> <b>${i < 0 ? 'New' : 'Edit'} Sales Order &middot; ${esc(r.id)}</b></span><button type="button" class="go alt" onclick="d.close()">Close</button></div>
    <form onsubmit="saveSo(event, ${i})">
    ${SO_SECTIONS.map(([title, list], n) => `<div class="sf-sec"><h4>${n + 1}. ${title}</h4><div class="tkg">${list.map(input).join('')}</div></div>`).join('')}
    <datalist id="so-customers">${S.customers.map(c => `<option value="${esc(c.name)}">`).join('')}</datalist>
    <div class="sf-sec"><h4>4. Customer PO PDF Attachment *</h4><div class="tkg">
      <label>Attach PDF (max 10 MB)<input type="file" name="pdf" accept=".pdf">${r.pdfName ? `<small>Current: ${esc(r.pdfName)}</small>` : ''}</label>
      <label>or SharePoint / folder link<input type="url" name="pdfLink" value="${esc(r.pdfLink)}" placeholder="https://"></label></div>
      ${r.pdfKey ? `<p><button type="button" class="go alt" onclick="openPo(${i})">Download PO PDF</button></p>` : ''}</div>
    <p id="msg" class="err"></p>${write ? '<button class="go">Save Sales Order</button>' : 'Read-only access.'}
    ${i >= 0 ? `<button type="button" class="go alt" style="margin:0 0 16px 16px" onclick="printSo(${i})">Print Form</button>` : ''}</form></div>`;
  const form = d.querySelector('form');
  form.customer.onchange = () => {
    const c = S.customers.find(x => x.name == form.customer.value);
    if (c) form.address.value = c.address || '';
  };
  if (i >= 0) addDelete('sales', S.sales[i]);
  d.showModal();
}

async function saveSo(e, i) {
  e.preventDefault();
  if (!canWriteModule('Sales')) return;
  const data = new FormData(e.target), file = data.get('pdf');
  data.delete('pdf');
  const old = i >= 0 ? S.sales[i] : null;
  const r = { ...old, id: old ? old.id : nextId('sales'), ...Object.fromEntries(data) };
  const fail = m => { document.getElementById('msg').textContent = m; };
  if (file?.size) {
    if (!/\.pdf$/i.test(file.name) || file.size > 1e7) return fail('Choose a PDF file under 10 MB.');
    const key = 'po-' + Date.now() + '.pdf';
    const { error } = await sbc.storage.from('po').upload(key, file, { contentType: 'application/pdf' });
    if (error) return fail('Could not upload the PDF: ' + error.message);
    r.pdfKey = key;
    r.pdfName = file.name;
  }
  if (!r.pdfKey && !r.pdfLink) return fail('Attach the customer PO PDF or enter its link.');
  r.advance = Number(r.advance) || 0;
  r.amount = Number(r.amount) || 0;
  r.stage = soStatus(r);
  r.updatedBy = actorLabel();
  r.updatedAt = new Date().toISOString();
  if (old) Object.assign(old, r);
  else S.sales.push({ ...r, createdBy: actorLabel() });
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (x) { return fail('Could not save: browser storage is full or blocked.'); }
  d.close();
  show(cur);
}

async function openPo(i) {
  const r = S.sales[i];
  const { data, error } = await sbc.storage.from('po').download(r.pdfKey);
  if (error) return alert('Could not download the PDF: ' + error.message);
  const a = document.createElement('a');
  a.href = URL.createObjectURL(data);
  a.download = r.pdfName;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

function printSo(i) {
  const r = S.sales[i];
  document.getElementById('pa').innerHTML = `<div class="paper"><h2>AEROTECH SYSTEMS PVT. LTD.</h2><p>Sales Order Entry Form (Customer PO) &middot; SO Ref: <b>${esc(r.id)}</b></p>
    ${SO_SECTIONS.map(([title, list]) => `<b>${title}</b><table class="goods">${list.map(f => `<tr><th style="width:38%">${f[1]}</th><td>${esc(soValue(r, f, i))}</td></tr>`).join('')}</table>`).join('')}
    <p><b>Customer PO PDF:</b> ${esc(r.pdfName || r.pdfLink || '')}</p>
    <table class="goods"><tr>${['Prepared By (Sales)', 'Verified By (Service Coord.)', 'Approved By (Authorized Signatory)'].map(x => `<td style="height:80px;vertical-align:top"><b>${x}</b><br><br><br>Signature &amp; Date</td>`).join('')}</tr></table></div>`;
  d.close();
  window.print();
}

const soFilter = { status: '', from: '', to: '' };
function soRows() {
  const q = document.getElementById('q').value.trim().toLowerCase();
  return S.sales.map((r, i) => [r, i]).filter(([r]) => {
    const k = dateKey(r.date || '');
    return JSON.stringify(r).toLowerCase().includes(q) && (!soFilter.status || soStatus(r) == soFilter.status)
      && (!soFilter.from || k >= soFilter.from) && (!soFilter.to || (k && k <= soFilter.to));
  });
}
function soRegister() {
  const list = soRows();
  const total = list.reduce((n, [r]) => n + Number(r.advance || 0), 0);
  const value = list.reduce((n, [r]) => n + Number(r.amount || 0), 0);
  const tile = (name, value) => `<div class="stat"><em>${name}</em><strong>${value}</strong></div>`;
  const delivered = list.filter(([r]) => r.materialDate || r.projectStart).length;
  const date = (k, name) => `<label>${name}<input type="date" value="${soFilter[k]}" onchange="soFilter.${k}=this.value;show(cur)"></label>`;
  return `<div class="chips"><label>Status<select onchange="soFilter.status=this.value;show(cur)"><option value="">All</option>${['Open', 'Delivered / In Execution', 'Pending Final Payment', 'Closed'].map(x => `<option ${soFilter.status == x ? 'selected' : ''}>${x}</option>`).join('')}</select></label>${date('from', 'PO Received From')}${date('to', 'PO Received To')}<button class="go alt" onclick="Object.keys(soFilter).forEach(k => soFilter[k] = '');show(cur)">Clear</button></div>
    <div class="stats">${tile('Total Orders', list.length)}${tile('Total Order Value', inr(value))}${tile('Total Advance Received', inr(total))}${tile('Delivered / In Execution', delivered)}${tile('Pending Final Payment', list.filter(([r]) => soStatus(r) == 'Pending Final Payment').length)}${tile('Closed Orders', list.filter(([r]) => r.finalPayDate).length)}</div>
    <div class="card"><div class="row"><b>Sales Order Register</b><span>${canWriteModule('Sales') ? '<button class="go" onclick="soForm(-1)">Create New</button> ' : ''}<button class="go alt" onclick="exportSo()">Export to Excel</button></span></div><div style="overflow-x:auto"><table class="register"><tr>${SO_FIELDS.map(f => `<th>${f[1]}</th>`).join('')}<th>PO PDF</th></tr>
    ${list.map(([r, i]) => `<tr>${SO_FIELDS.map(f => `<td>${f[0] == 'sn' ? `<button class="id" onclick="soForm(${i})">${esc(soValue(r, f, i))}</button>` : esc(soValue(r, f, i)) || '-'}</td>`).join('')}<td>${r.pdfKey ? `<button class="id" onclick="openPo(${i})">${esc(r.pdfName)}</button>` : /^https?:/i.test(r.pdfLink || '') ? `<a href="${esc(r.pdfLink)}" target="_blank" rel="noopener">Open link</a>` : '-'}</td></tr>`).join('')}
    <tr>${SO_FIELDS.map(f => `<td><b>${f[0] == 'sn' ? 'TOTAL' : f[0] == 'advance' ? total.toLocaleString('en-IN') : f[0] == 'amount' ? value.toLocaleString('en-IN') : ''}</b></td>`).join('')}<td></td></tr></table></div></div>`;
}
function exportSo() {
  const cell = x => { let t = String(x ?? ''); if (/^[=+\-@]/.test(t)) t = "'" + t; return '"' + t.replace(/"/g, '""') + '"'; };
  const rows = [[...SO_FIELDS.map(f => f[1]), 'PO PDF', 'Status'], ...soRows().map(([r, i]) => [...SO_FIELDS.map(f => soValue(r, f, i)), r.pdfName || r.pdfLink, soStatus(r)])];
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.map(x => x.map(cell).join(',')).join('\r\n')], { type: 'text/csv' }));
  a.download = 'aerotech_sales_order_register.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

const editWithoutSo = edit;
edit = function (i) { return cur == 'Sales Orders' ? soForm(i) : editWithoutSo(i); };
const bodyWithoutSo = body;
body = function () {
  if (cur != 'Sales Order Register') return bodyWithoutSo();
  const tabs = GROUPS.find(g => g[0] == 'Sales')[1].map(x => `<button class="${x == cur ? 'on' : ''}" onclick="show('${x}')">${x}</button>`).join('');
  return `<div class="tabs">${tabs}</div>${soRegister()}`;
};

const showWithoutFilters = show;
// Older records were saved as "Full Name (userid)": keep only the User ID.
function useIdsOnly() {
  for (const list of Object.values(S)) {
    if (!Array.isArray(list)) continue;
    for (const r of list) {
      for (const k of ['createdBy', 'updatedBy', 'by']) {
        if (typeof r?.[k] == 'string') r[k] = r[k].replace(/^.*\(([^()]+)\)$/, '$1');
      }
    }
  }
}

show = function (p) {
  addDemoData();
  prepareStock();
  prepareStaff();
  useIdsOnly();
  showWithoutFilters(p);
  if (currentUser) {
    showProjectNames();
    addFilters();
  }
};
