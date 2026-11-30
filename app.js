/* ============================================================
   DompetKu — Logika aplikasi (tanpa framework, tanpa build)
   ============================================================ */
'use strict';

const APP_VERSION = '1.1.0';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---------------- Penyimpanan lokal (aman bila diblokir) ---------------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem('dk_' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('dk_' + k, JSON.stringify(v)); } catch { /* penuh/diblokir */ } },
  del(k) { try { localStorage.removeItem('dk_' + k); } catch { } }
};

/* ---------------- Ikon ---------------- */
const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-6h4v6"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/>',
  cloud: '<path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.07 0l3-3a5 5 0 0 0-7.07-7.07l-1.5 1.5"/><path d="M14 11a5 5 0 0 0-7.07 0l-3 3a5 5 0 0 0 7.07 7.07l1.5-1.5"/>',
  table: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="M16 17l5-5-5-5M21 12H9"/>',
  sparkle: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 17l.8 2.2L22 20l-2.2.8L19 23l-.8-2.2L16 20l2.2-.8z"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5M12 15V3"/>',
  inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>'
};
const icon = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ''}</svg>`;
const fillIcons = (root = document) => $$('[data-icon]', root).forEach(el => { el.innerHTML = icon(el.dataset.icon); });

/* ---------------- Format ---------------- */
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtNum = (n) => Math.round(n || 0).toLocaleString('id-ID');
const fmtRp = (n) => 'Rp ' + fmtNum(Math.abs(n || 0));
const fmtRpSigned = (n) => (n < 0 ? '−' : '') + fmtRp(n);
const compact = (n) => {
  const a = Math.abs(n);
  if (a >= 1e9) return (n / 1e9).toFixed(a >= 1e10 ? 0 : 1).replace('.', ',').replace(/,0$/, '') + 'M';
  if (a >= 1e6) return (n / 1e6).toFixed(a >= 1e7 ? 0 : 1).replace('.', ',').replace(/,0$/, '') + 'jt';
  if (a >= 1e3) return Math.round(n / 1e3) + 'rb';
  return String(Math.round(n));
};
const pct = (x) => (Math.round(x * 1000) / 10).toLocaleString('id-ID') + '%';

/* ---------------- Tanggal ---------------- */
const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
const BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
const pad = (n) => String(n).padStart(2, '0');
const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseYmd = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const daysBetween = (a, b) => Math.round((parseYmd(b) - parseYmd(a)) / 864e5);
const fmtDate = (s) => { if (!s) return 'Tanpa tanggal'; const d = parseYmd(s); return `${d.getDate()} ${BLN[d.getMonth()]} ${d.getFullYear()}`; };
const fmtDateLong = (s) => { if (!s) return 'Tanpa tanggal'; const d = parseYmd(s); return `${HARI[d.getDay()]}, ${d.getDate()} ${BULAN[d.getMonth()]} ${d.getFullYear()}`; };
const dayLabel = (s) => {
  if (!s) return 'Tanpa tanggal';
  const t = ymd(today());
  if (s === t) return 'Hari ini';
  if (s === ymd(addDays(today(), -1))) return 'Kemarin';
  return fmtDateLong(s);
};
const genId = () => 'T' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 6).toUpperCase();

/* ---------------- Kategori: ikon & warna ---------------- */
const CAT_RULES = [
  [/makan|minum|food|kuliner|jajan|kopi|resto|sarapan|snack|warung/i, '🍜'],
  [/transport|bensin|bbm|ojek|ojol|grab|gojek|parkir|tol|kereta|krl|bus|taksi|kendaraan|motor|mobil/i, '🛵'],
  [/belanja|groceries|supermarket|pasar|rumah ?tangga|sabun|minimarket/i, '🛒'],
  [/tagihan|listrik|pln|air|pdam|internet|wifi|pulsa|paket data|utilitas|token/i, '💡'],
  [/sehat|obat|dokter|apotek|bpjs|klinik|rumah sakit|medis/i, '💊'],
  [/hiburan|nonton|film|game|streaming|netflix|spotify|liburan|wisata|rekreasi/i, '🎬'],
  [/pendidikan|sekolah|kuliah|kursus|buku|les\b/i, '📚'],
  [/sewa|kos|kontrakan|tempat tinggal|kpr/i, '🏠'],
  [/pakaian|baju|sepatu|fashion|perawatan|skincare|salon|cukur/i, '👕'],
  [/sosial|donasi|zakat|sedekah|infaq|infak|amal|kado|hadiah|kondangan/i, '🤲'],
  [/cicilan|utang|hutang|kredit|pinjaman|paylater/i, '💳'],
  [/gaji|salary|upah|honor/i, '💼'],
  [/bonus|thr|insentif/i, '🎁'],
  [/usaha|jualan|bisnis|freelance|proyek|sampingan|dagang/i, '🧑‍💻'],
  [/investasi|bunga|dividen|saham|reksa/i, '📈'],
  [/tabung|saving/i, '🐷'],
  [/anak|bayi|susu/i, '🍼'],
  [/hewan|kucing|anjing|pet/i, '🐾'],
  [/kiriman|orang ?tua|keluarga/i, '👪']
];
const PALETTE = ['#7C5CFF', '#4F7CFF', '#0FB9A6', '#F0527A', '#F59E0B', '#22B8F0', '#A95CFF', '#10B981', '#FF7A59', '#E056C1', '#3BC9DB', '#64748B'];
let CAT_COLORS = {};
const catEmoji = (name, type) => { for (const [re, e] of CAT_RULES) if (re.test(name || '')) return e; return type === 'pemasukan' ? '💰' : '💸'; };
const catColor = (name) => {
  if (CAT_COLORS[name]) return CAT_COLORS[name];
  let h = 0; for (const c of String(name)) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return PALETTE[h % PALETTE.length];
};
const TYPE_ORDER = ['pengeluaran', 'pemasukan', 'tabungan'];
const TYPE_INFO = {
  pengeluaran: { label: 'Pengeluaran', sign: '−', cls: 'out', btn: '' },
  pemasukan: { label: 'Pemasukan', sign: '+', cls: 'in', btn: 'income' },
  tabungan: { label: 'Tabungan', sign: '−', cls: 'save', btn: 'save' }
};
const typeList = () => TYPE_ORDER.filter(t => (meta().types || ['pengeluaran', 'pemasukan']).includes(t));
const hasTab = () => typeList().includes('tabungan');
const DEFAULT_CATS = {
  pengeluaran: ['Makanan & Minuman', 'Transportasi', 'Belanja', 'Tagihan', 'Kesehatan', 'Hiburan', 'Lainnya'],
  pemasukan: ['Gaji', 'Bonus', 'Usaha Sampingan', 'Lainnya'],
  tabungan: ['Dana Darurat']
};

/* ---------------- State ---------------- */
const S = {
  cfg: store.get('cfg', null),
  demo: store.get('demo', false),
  data: store.get('cache', null),
  queue: store.get('queue', []),
  period: store.get('period', { key: 'month' }),
  lastSync: store.get('lastSync', null),
  view: 'home',
  hist: { q: '', type: 'all', cat: '', from: '', to: '', open: false, limit: 60 },
  trend: 'daily',
  form: null,
  editing: null,
  charts: {},
  loading: false,
  syncing: false,
  hiddenAt: 0,
  installEvt: null
};

/* ============================================================
   API
   ============================================================ */
async function api(action, payload = {}) {
  if (S.demo) return demoApi(action, payload);
  if (!S.cfg) throw new Error('Aplikasi belum terhubung ke spreadsheet.');
  const ctrl = new AbortController();
  const tm = setTimeout(() => ctrl.abort(), action === 'scan' ? 60000 : 30000);
  let res;
  try {
    // Body teks biasa (tanpa header khusus) agar tidak memicu CORS preflight di Apps Script.
    res = await fetch(S.cfg.url, { method: 'POST', body: JSON.stringify({ token: S.cfg.token, action, payload }), signal: ctrl.signal, redirect: 'follow' });
  } catch (e) {
    const err = new Error(navigator.onLine === false ? 'Tidak ada koneksi internet.' : 'Server tidak bisa dihubungi. Coba lagi sebentar.');
    err.network = true; throw err;
  } finally { clearTimeout(tm); }
  let json;
  try { json = await res.json(); } catch {
    throw new Error('Respon server tidak dikenali. Pastikan URL berakhiran /exec dan akses deployment "Siapa saja".');
  }
  if (!json.ok) { const err = new Error(json.error || 'Terjadi kesalahan.'); err.code = json.code; throw err; }
  return json.data;
}

/* ---------------- Mode demo (data contoh di HP) ---------------- */
function genDemo() {
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const tx = []; const t = today();
  const push = (d, type, kategori, nominal, catatan, metode) => tx.push({ id: genId() + tx.length, type, tanggal: ymd(d), kategori, nominal: Math.round(nominal / 500) * 500, catatan, metode });
  for (let i = 0; i < 130; i++) {
    const d = addDays(t, -i); const dd = d.getDate(); const wk = d.getDay();
    if (dd === 1) { push(d, 'pemasukan', 'Gaji', 9500000, 'Gaji bulanan', 'Transfer'); push(d, 'pengeluaran', 'Tempat Tinggal', 1800000, 'Sewa kontrakan', 'Transfer'); }
    if (dd === 16 && rnd() > .35) push(d, 'pemasukan', 'Usaha Sampingan', 600000 + rnd() * 1400000, 'Proyek desain', 'Transfer');
    if (dd === 5) { push(d, 'pengeluaran', 'Tagihan', 300000, 'Internet rumah', 'Transfer'); push(d, 'pengeluaran', 'Tagihan', 280000 + rnd() * 120000, 'Listrik PLN', 'QRIS'); }
    const meals = 1 + Math.floor(rnd() * 2.4);
    for (let k = 0; k < meals; k++) push(d, 'pengeluaran', 'Makanan & Minuman', 15000 + rnd() * 70000, pick(['Makan siang', 'Kopi', 'Nasi goreng', 'Bakso', 'Sarapan', 'Martabak']), pick(['QRIS', 'Tunai', 'QRIS']));
    if (rnd() > .55) push(d, 'pengeluaran', 'Transportasi', 12000 + rnd() * 40000, pick(['Bensin', 'Ojol ke kantor', 'Parkir', 'KRL']), pick(['Tunai', 'QRIS']));
    if (rnd() > .86) push(d, 'pengeluaran', 'Belanja', 90000 + rnd() * 380000, pick(['Belanja bulanan', 'Sabun & deterjen', 'Minimarket']), 'QRIS');
    if ((wk === 6 || wk === 0) && rnd() > .5) push(d, 'pengeluaran', 'Hiburan', 50000 + rnd() * 150000, pick(['Nonton bioskop', 'Main game', 'Jalan-jalan']), 'QRIS');
    if (rnd() > .95) push(d, 'pengeluaran', 'Kesehatan', 40000 + rnd() * 200000, 'Obat & vitamin', 'Tunai');
    if (dd === 2) { push(d, 'tabungan', 'Dana Darurat', 1000000, 'Setoran rutin', 'Transfer'); push(d, 'tabungan', 'Liburan Bali', 500000, 'Setoran rutin', 'Transfer'); }
  }
  return tx.sort((a, b) => b.tanggal.localeCompare(a.tanggal));
}
async function demoApi(action, p) {
  await new Promise(r => setTimeout(r, action === 'scan' ? 1400 : 250));
  let txs = store.get('demoData', null);
  if (!txs) { txs = genDemo(); store.set('demoData', txs); }
  const meta = () => {
    const freq = (type) => { const f = {}; txs.filter(t => t.type === type).forEach(t => f[t.kategori] = (f[t.kategori] || 0) + 1); return Object.keys(f).sort((a, b) => f[b] - f[a]); };
    return { types: ['pemasukan', 'pengeluaran', 'tabungan'], categories: { pemasukan: freq('pemasukan'), pengeluaran: freq('pengeluaran'), tabungan: ['Dana Darurat', 'Liburan Bali', 'Laptop Baru'] }, fixedCategories: { tabungan: true }, metode: ['Tunai', 'QRIS', 'Transfer'], hasMetode: true, hasId: true, scanEnabled: true, spreadsheet: 'Mode Demo' };
  };
  const save = () => store.set('demoData', txs.sort((a, b) => b.tanggal.localeCompare(a.tanggal)));
  switch (action) {
    case 'list': return { transactions: txs, meta: meta() };
    case 'add': if (!txs.some(t => t.id === p.id)) txs.push({ ...p }); save(); return p;
    case 'update': { const i = txs.findIndex(t => t.id === p.id); if (i < 0) throw new Error('Transaksi tidak ditemukan'); txs[i] = { ...p }; save(); return p; }
    case 'delete': txs = txs.filter(t => t.id !== p.id); save(); return { id: p.id };
    case 'config': return {
      spreadsheet: 'Mode Demo', scanEnabled: true, sheets: {
        pemasukan: { name: 'Pemasukan', headerRow: 1, dataRows: txs.filter(t => t.type === 'pemasukan').length, columns: { tanggal: 'Tanggal', nominal: 'Jumlah', kategori: 'Kategori', catatan: 'Keterangan', metode: 'Metode', id: 'ID' } },
        pengeluaran: { name: 'Pengeluaran', headerRow: 1, dataRows: txs.filter(t => t.type === 'pengeluaran').length, columns: { tanggal: 'Tanggal', nominal: 'Jumlah', kategori: 'Kategori', catatan: 'Keterangan', metode: 'Metode', id: 'ID' } }
      }
    };
    case 'scan': {
      const cats = p.categories || [];
      return { nominal: [27500, 45300, 86000, 125000][Math.floor(Math.random() * 4)], tanggal: ymd(today()), toko: 'Indomaret', catatan: 'Indomaret — belanja harian', kategori: cats.find(c => /belanja|makan/i.test(c)) || cats[0] || null, metode: 'QRIS' };
    }
    default: return { ok: true };
  }
}

/* ============================================================
   DATA & SINKRONISASI
   ============================================================ */
function allTx() {
  const base = (S.data && S.data.transactions) || [];
  const pending = S.queue.filter(q => q.action === 'add').map(q => ({ ...q.payload, pending: true, failed: !!q.error }));
  return pending.concat(base.filter(t => !pending.some(p => p.id === t.id)));
}
function meta() { return (S.data && S.data.meta) || { types: ['pengeluaran', 'pemasukan'], categories: { pemasukan: [], pengeluaran: [] }, fixedCategories: {}, metode: ['Tunai', 'QRIS', 'Transfer'], hasMetode: true, scanEnabled: false }; }
function categoriesFor(type) {
  const fromData = meta().categories[type] || [];
  if ((meta().fixedCategories || {})[type] && fromData.length) return fromData.slice();
  const custom = store.get('customCats', {})[type] || [];
  const list = [...fromData];
  custom.forEach(c => { if (!list.includes(c)) list.push(c); });
  if (!list.length) return DEFAULT_CATS[type].slice();
  return list;
}
function buildColorMap() {
  CAT_COLORS = {};
  const f = {}; allTx().forEach(t => { if (t.type === 'pengeluaran') f[t.kategori || 'Tanpa kategori'] = (f[t.kategori || 'Tanpa kategori'] || 0) + t.nominal; });
  Object.keys(f).sort((a, b) => f[b] - f[a]).forEach((k, i) => { if (i < PALETTE.length) CAT_COLORS[k] = PALETTE[i]; });
}

async function loadData({ silent = true } = {}) {
  if (S.loading) return;
  S.loading = true; setRefreshSpin(true);
  try {
    const d = await api('list');
    S.data = d; store.set('cache', d);
    S.lastSync = Date.now(); store.set('lastSync', S.lastSync);
    onData();
    if (!silent) toast('Data diperbarui dari spreadsheet', 'success');
  } catch (e) {
    if (e.code === 'AUTH') toast('Kunci rahasia ditolak server. Hubungkan ulang di Setelan.', 'error');
    else if (!silent || !S.data) toast(e.message, e.network ? 'warn' : 'error');
    if (!S.data) renderAll();
  } finally { S.loading = false; setRefreshSpin(false); }
}

function onData() { buildColorMap(); renderAll(); updateSyncPill(); }

function enqueue(action, payload) {
  S.queue.push({ action, payload, at: Date.now() });
  store.set('queue', S.queue);
  updateSyncPill();
}

async function syncQueue() {
  if (S.syncing || !S.queue.length) return;
  S.syncing = true; updateSyncPill();
  let sent = 0, failed = false;
  while (S.queue.length) {
    const item = S.queue[0];
    try {
      const res = await api(item.action, item.payload);
      S.queue.shift(); store.set('queue', S.queue); sent++;
      if (S.data && item.action === 'add') {
        S.data.transactions = [{ ...item.payload, ...(res || {}) }].concat(S.data.transactions.filter(t => t.id !== item.payload.id));
        S.data.transactions.sort((a, b) => (b.tanggal || '').localeCompare(a.tanggal || ''));
        store.set('cache', S.data);
      }
    } catch (e) {
      if (!e.network) { item.error = e.message; store.set('queue', S.queue); toast('Gagal menyimpan: ' + e.message, 'error'); }
      failed = true; break;
    }
  }
  S.syncing = false;
  if (sent) {
    toast(sent === 1 ? 'Tersimpan ke spreadsheet ✓' : `${sent} transaksi tersimpan ke spreadsheet ✓`, 'success');
    onData();
    if (!S.demo) setTimeout(() => loadData(), 1500);
  } else if (failed) { renderAll(); }
  updateSyncPill();
}

function updateSyncPill() {
  const el = $('#sync-pill');
  if (S.demo) { el.hidden = false; el.className = 'sync-pill demo'; el.textContent = 'Mode demo'; return; }
  const n = S.queue.length;
  if (!n) { el.hidden = true; return; }
  el.hidden = false; el.className = 'sync-pill';
  el.textContent = S.syncing ? 'Menyimpan…' : (S.queue.some(q => q.error) ? `${n} gagal` : `${n} antre`);
}
function setRefreshSpin(on) { $('#btn-refresh').classList.toggle('spinning', on); }

/* ============================================================
   PERIODE
   ============================================================ */
const PERIODS = [['today', 'Hari ini'], ['week', 'Minggu ini'], ['month', 'Bulan ini'], ['lastmonth', 'Bulan lalu'], ['year', 'Tahun ini'], ['custom', 'Custom']];
function periodRange(p = S.period) {
  const t = today();
  switch (p.key) {
    case 'today': return { from: ymd(t), to: ymd(t) };
    case 'week': { const s = addDays(t, -((t.getDay() + 6) % 7)); return { from: ymd(s), to: ymd(addDays(s, 6)) }; }
    case 'lastmonth': return { from: ymd(new Date(t.getFullYear(), t.getMonth() - 1, 1)), to: ymd(new Date(t.getFullYear(), t.getMonth(), 0)) };
    case 'year': return { from: `${t.getFullYear()}-01-01`, to: `${t.getFullYear()}-12-31` };
    case 'custom': if (p.from && p.to) return p.from <= p.to ? { from: p.from, to: p.to } : { from: p.to, to: p.from };
    // eslint-disable-next-line no-fallthrough
    default: return { from: ymd(new Date(t.getFullYear(), t.getMonth(), 1)), to: ymd(new Date(t.getFullYear(), t.getMonth() + 1, 0)) };
  }
}
/** Akhir efektif = min(akhir periode, hari ini) — agar rata-rata & perbandingan adil. */
function effectiveRange(r) { const t = ymd(today()); return { from: r.from, to: r.to > t && r.from <= t ? t : r.to }; }
function prevRange(p, r) {
  const e = effectiveRange(r); const from = parseYmd(e.from); const span = daysBetween(e.from, e.to);
  if (p.key === 'month' || p.key === 'lastmonth') {
    const pf = new Date(from.getFullYear(), from.getMonth() - 1, 1); const last = new Date(pf.getFullYear(), pf.getMonth() + 1, 0);
    let pt = addDays(pf, span); if (pt > last) pt = last; return { from: ymd(pf), to: ymd(pt) };
  }
  if (p.key === 'year') { const pf = new Date(from.getFullYear() - 1, 0, 1); return { from: ymd(pf), to: ymd(addDays(pf, span)) }; }
  return { from: ymd(addDays(from, -(span + 1))), to: ymd(addDays(from, -1)) };
}
const prevLabel = (p) => ({ today: 'kemarin', week: 'minggu lalu', month: 'bulan lalu', lastmonth: '2 bulan lalu', year: 'tahun lalu' }[p.key] || 'periode sebelumnya');
const inRange = (t, r) => t.tanggal && t.tanggal >= r.from && t.tanggal <= r.to;
function summarize(list) {
  let inc = 0, exp = 0, tab = 0; const byCat = {};
  list.forEach(t => {
    if (t.type === 'pemasukan') inc += t.nominal;
    else if (t.type === 'tabungan') tab += t.nominal;
    else { exp += t.nominal; const k = t.kategori || 'Tanpa kategori'; byCat[k] = (byCat[k] || 0) + t.nominal; }
  });
  return { inc, exp, tab, net: inc - exp - tab, byCat };
}
function periodChips() {
  const p = S.period;
  return `<div class="period" role="tablist">${PERIODS.map(([k, l]) => `<button class="chip ${p.key === k ? 'active' : ''}" data-period="${k}">${l}</button>`).join('')}</div>
  ${p.key === 'custom' ? `<div class="custom-range"><input type="date" class="input" data-range="from" value="${esc(p.from || '')}" aria-label="Dari tanggal"><span class="muted">–</span><input type="date" class="input" data-range="to" value="${esc(p.to || '')}" aria-label="Sampai tanggal"></div>` : ''}`;
}
function bindPeriod(root) {
  $$('[data-period]', root).forEach(b => b.onclick = () => {
    const k = b.dataset.period;
    if (k === 'custom' && !S.period.from) { const r = periodRange(); S.period = { key: 'custom', from: r.from, to: ymd(today()) }; }
    else S.period = { ...S.period, key: k };
    store.set('period', S.period); renderAll();
  });
  $$('[data-range]', root).forEach(inp => inp.onchange = () => { S.period[inp.dataset.range] = inp.value; store.set('period', S.period); renderAll(); });
}

/* ============================================================
   RENDER: BERANDA
   ============================================================ */
function txRow(t, i = 0) {
  const col = catColor(t.kategori || 'Tanpa kategori');
  const title = t.catatan || t.kategori || 'Transaksi';
  const sub = (t.catatan ? [t.kategori || 'Tanpa kategori', t.metode] : [t.metode, fmtDate(t.tanggal)]).filter(Boolean).join(' · ');
  return `<button class="tx" data-id="${esc(t.id)}" style="animation-delay:${Math.min(i, 12) * 25}ms">
    <span class="tx-ic" style="background:${t.type === 'tabungan' ? '#4F7CFF1F' : col + '1F'}">${txEmoji(t)}</span>
    <span class="tx-main"><b>${esc(title)}</b><small>${esc(t.type === 'tabungan' ? 'Tabungan · ' + sub : sub)}</small></span>
    <span class="tx-amt ${TYPE_INFO[t.type].cls} num">${TYPE_INFO[t.type].sign}${fmtRp(t.nominal)}${t.pending ? `<small>${t.failed ? 'gagal' : 'menyimpan…'}</small>` : ''}</span>
  </button>`;
}
function txEmoji(t) { return t.type === 'tabungan' ? '🐷' : catEmoji(t.kategori, t.type); }
function deltaBadge(cur, prev, goodWhenDown) {
  if (!prev && !cur) return '<span class="badge flat">—</span>';
  if (!prev) return '<span class="badge flat">baru</span>';
  const d = (cur - prev) / prev;
  if (Math.abs(d) < 0.005) return '<span class="badge flat">sama</span>';
  const up = d > 0; const good = goodWhenDown ? !up : up;
  return `<span class="badge ${good ? 'down' : 'up'}">${up ? '▲' : '▼'} ${pct(Math.abs(d))}</span>`;
}
function emptyArt() {
  return `<svg viewBox="0 0 120 100" fill="none"><defs><linearGradient id="eg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4F7CFF"/><stop offset="1" stop-color="#A95CFF"/></linearGradient></defs>
  <ellipse cx="60" cy="88" rx="38" ry="6" fill="#0F172A" opacity=".06"/><rect x="22" y="22" width="76" height="56" rx="14" fill="url(#eg)" opacity=".16"/>
  <rect x="30" y="14" width="60" height="56" rx="12" fill="#fff" stroke="url(#eg)" stroke-width="2.5"/><path d="M42 34h36M42 44h24M42 54h30" stroke="url(#eg)" stroke-width="3" stroke-linecap="round" opacity=".7"/>
  <circle cx="92" cy="22" r="10" fill="#12C8B4" opacity=".85"/><path d="M92 17v10M87 22h10" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></svg>`;
}
function emptyState(title, text, withBtn = true) {
  return `<div class="empty glass">${emptyArt()}<h4>${title}</h4><p>${text}</p>${withBtn ? `<button class="btn btn-primary" data-act="add">${icon('plus')} Tambah transaksi</button>` : ''}</div>`;
}
function skeletonHome() {
  return `<div class="skeleton" style="height:40px;margin-bottom:14px;border-radius:999px"></div><div class="skeleton" style="height:190px;border-radius:26px"></div>
  <div class="insights" style="margin-top:24px"><div class="skeleton" style="height:96px"></div><div class="skeleton" style="height:96px"></div></div>
  <div class="skeleton" style="height:220px;margin-top:24px"></div>`;
}

function renderHome() {
  const el = $('#v-home');
  if (!S.data) { el.innerHTML = skeletonHome(); return; }
  const r = periodRange(); const e = effectiveRange(r); const pr = prevRange(S.period, r);
  const txs = allTx();
  const cur = txs.filter(t => inRange(t, r)); const prev = txs.filter(t => inRange(t, pr));
  const s = summarize(cur), ps = summarize(prev);
  const days = Math.max(1, daysBetween(e.from, e.to) + 1);
  const avg = s.exp / days;
  const cats = Object.entries(s.byCat).sort((a, b) => b[1] - a[1]);
  const top = cats[0];
  const exps = cur.filter(t => t.type === 'pengeluaran');
  const biggest = exps.slice().sort((a, b) => b.nominal - a.nominal)[0];
  const byDay = {}; exps.forEach(t => byDay[t.tanggal] = (byDay[t.tanggal] || 0) + t.nominal);
  const worstDay = Object.entries(byDay).sort((a, b) => b[1] - a[1])[0];
  const diff = s.exp - ps.exp;

  let html = periodChips();
  html += `<div class="hero">
    <div class="hero-label">${hasTab() ? 'Sisa dana' : 'Saldo bersih'} · ${esc(periodTitle(r))}</div>
    <div class="hero-amount num" id="hero-amt" data-to="${s.net}">${fmtRpSigned(s.net)}</div>
    <div class="hero-split ${hasTab() ? 'three' : ''}">
      <div><small><span class="dot" style="background:#7CF5E6"></span>Pemasukan</small><b class="num">${hasTab() ? compactRp(s.inc) : fmtRp(s.inc)}</b><span class="delta">${deltaText(s.inc, ps.inc)}</span></div>
      <div><small><span class="dot" style="background:#FFB4C6"></span>Pengeluaran</small><b class="num">${hasTab() ? compactRp(s.exp) : fmtRp(s.exp)}</b><span class="delta">${deltaText(s.exp, ps.exp)}</span></div>
      ${hasTab() ? `<div><small><span class="dot" style="background:#BFD3FF"></span>Tabungan</small><b class="num">${compactRp(s.tab)}</b><span class="delta">${deltaText(s.tab, ps.tab)}</span></div>` : ''}
    </div></div>`;

  if (!cur.length) {
    html += `<div style="margin-top:18px">${emptyState('Belum ada transaksi di periode ini', 'Catat pengeluaran pertamamu — cukup beberapa detik.')}</div>`;
  } else {
    html += `<div class="section-title"><h3>Insight</h3></div><div class="insights">`;
    if (top) html += `<div class="insight wide glass"><span class="ic" style="background:${catColor(top[0])}1F">${catEmoji(top[0])}</span>
      <div style="flex:1;min-width:0"><small>Pengeluaran terbesar</small><b>${esc(top[0])}</b><div class="sub">${fmtRp(top[1])} · ${pct(top[1] / (s.exp || 1))} dari total pengeluaran</div></div></div>`;
    html += `<div class="insight glass"><span class="ic" style="background:rgba(124,92,255,.12)">📆</span><small>Rata-rata harian</small><b class="num">${fmtRp(avg)}</b><div class="sub">dari ${days} hari</div></div>`;
    html += `<div class="insight glass"><span class="ic" style="background:${diff > 0 ? 'rgba(240,82,122,.12)' : 'rgba(15,185,166,.12)'}">${diff > 0 ? '📈' : '📉'}</span><small>vs ${prevLabel(S.period)}</small>
      <b>${deltaBadge(s.exp, ps.exp, true)}</b><div class="sub">${ps.exp ? (diff > 0 ? `${fmtRp(diff)} lebih boros` : `${fmtRp(-diff)} lebih hemat`) : 'belum ada data pembanding'}</div></div>`;
    if (biggest) html += `<div class="insight glass"><span class="ic" style="background:rgba(245,158,11,.14)">🧾</span><small>Transaksi terbesar</small><b class="num">${fmtRp(biggest.nominal)}</b><div class="sub" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(biggest.catatan || biggest.kategori)}</div></div>`;
    if (worstDay && days > 1) html += `<div class="insight glass"><span class="ic" style="background:rgba(34,184,240,.14)">🔥</span><small>Hari paling boros</small><b class="num">${fmtRp(worstDay[1])}</b><div class="sub">${esc(dayLabel(worstDay[0]))}</div></div>`;
    if (hasTab() && s.inc > 0) html += `<div class="insight wide glass"><span class="ic" style="background:rgba(79,124,255,.12)">🐷</span>
      <div style="flex:1"><small>Rasio tabungan</small><b>${pct(s.tab / s.inc)} dari pemasukan</b><div class="sub">${fmtRp(s.tab)} disetor ke tabungan${cur.some(t => t.type === 'tabungan') ? ' · terbanyak: ' + esc(Object.entries(cur.filter(t => t.type === 'tabungan').reduce((o, t) => (o[t.kategori] = (o[t.kategori] || 0) + t.nominal, o), {})).sort((a, b) => b[1] - a[1])[0][0]) : ''}</div></div></div>`;
    if (s.inc > 0) {
      const ratio = s.exp / s.inc;
      html += `<div class="insight wide glass"><span class="ic" style="background:${ratio > 1 ? 'rgba(240,82,122,.12)' : 'rgba(15,185,166,.12)'}">${ratio > 1 ? '⚠️' : '💪'}</span>
        <div style="flex:1"><small>Rasio pengeluaran</small><b>${pct(ratio)} dari pemasukan</b>
        <div class="bar-track" style="margin-top:8px"><div class="bar-fill" style="width:${Math.min(100, ratio * 100)}%;background:${ratio > 1 ? 'var(--expense)' : ratio > .8 ? 'var(--warn)' : 'var(--income)'}"></div></div></div></div>`;
    }
    html += `</div>`;
    html += `<div class="section-title"><h3>Transaksi terbaru</h3><button data-goto="history">Lihat semua</button></div>
      <div class="tx-list glass">${txs.filter(t => t.tanggal <= r.to).slice(0, 6).map(txRow).join('')}</div>`;
  }
  el.innerHTML = html;
  bindPeriod(el);
  animateNumber($('#hero-amt'), s.net);
}
const compactRp = (n) => 'Rp ' + (Math.abs(n) >= 1e6 ? compact(n) : fmtNum(n));
function deltaText(cur, prev) {
  if (hasTab()) { if (!prev) return '&nbsp;'; const d = (cur - prev) / prev; return Math.abs(d) < .005 ? 'sama' : `${d > 0 ? '▲' : '▼'} ${pct(Math.abs(d))}`; }
  if (!prev) return cur ? 'belum ada pembanding' : '&nbsp;';
  const d = (cur - prev) / prev; if (Math.abs(d) < .005) return `sama dgn ${prevLabel(S.period)}`;
  return `${d > 0 ? '▲' : '▼'} ${pct(Math.abs(d))} vs ${prevLabel(S.period)}`;
}
function periodTitle(r) {
  const k = S.period.key;
  if (k === 'today') return 'Hari ini';
  if (k === 'month' || k === 'lastmonth') { const d = parseYmd(r.from); return `${BULAN[d.getMonth()]} ${d.getFullYear()}`; }
  if (k === 'year') return 'Tahun ' + r.from.slice(0, 4);
  return `${fmtDate(r.from)} – ${fmtDate(r.to)}`;
}
function animateNumber(el, to) {
  if (!el) return;
  const dur = 650, start = performance.now();
  const step = (now) => { const p = Math.min(1, (now - start) / dur); const v = to * (1 - Math.pow(1 - p, 3)); el.textContent = fmtRpSigned(v); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

/* ============================================================
   RENDER: RIWAYAT
   ============================================================ */
function renderHistory() {
  const el = $('#v-history');
  if (!S.data) { el.innerHTML = `<div class="skeleton" style="height:50px"></div><div class="skeleton" style="height:300px;margin-top:14px"></div>`; return; }
  const h = S.hist;
  const allCats = [...new Set(allTx().map(t => t.kategori).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'id'));
  const filtersOn = h.type !== 'all' || h.cat || h.from || h.to;
  el.innerHTML = `
    <div class="search">${icon('search')}<input class="input" id="h-q" type="search" placeholder="Cari catatan, kategori, nominal…" value="${esc(h.q)}" autocomplete="off">
      <button class="icon-btn ${filtersOn ? 'on' : ''}" id="h-filter" aria-label="Filter">${icon('filter')}</button></div>
    <div class="filter-panel glass ${h.open ? '' : 'hidden'}" id="h-panel">
      <label class="label">Jenis</label>
      <div class="chips">${[['all', 'Semua'], ...typeList().map(t => [t, TYPE_INFO[t].label])].map(([k, l]) => `<button class="chip ${h.type === k ? 'active' : ''}" data-htype="${k}">${l}</button>`).join('')}</div>
      <label class="label" for="h-cat">Kategori</label>
      <select class="input" id="h-cat"><option value="">Semua kategori</option>${allCats.map(c => `<option ${h.cat === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select>
      <label class="label">Rentang tanggal</label>
      <div class="filter-grid"><input type="date" class="input" id="h-from" value="${esc(h.from)}" aria-label="Dari"><input type="date" class="input" id="h-to" value="${esc(h.to)}" aria-label="Sampai"></div>
      <button class="btn btn-ghost btn-block" id="h-reset" style="margin-top:12px;height:42px">Reset filter</button>
    </div>
    <div id="h-list"></div>`;
  const q = $('#h-q'); let tm;
  q.oninput = () => { clearTimeout(tm); tm = setTimeout(() => { h.q = q.value; h.limit = 60; renderHistoryList(); }, 160); };
  $('#h-filter').onclick = () => { h.open = !h.open; $('#h-panel').classList.toggle('hidden', !h.open); };
  $$('[data-htype]', el).forEach(b => b.onclick = () => { h.type = b.dataset.htype; renderHistory(); });
  $('#h-cat').onchange = (e) => { h.cat = e.target.value; renderHistory(); };
  $('#h-from').onchange = (e) => { h.from = e.target.value; renderHistory(); };
  $('#h-to').onchange = (e) => { h.to = e.target.value; renderHistory(); };
  $('#h-reset').onclick = () => { Object.assign(h, { type: 'all', cat: '', from: '', to: '', q: '', limit: 60 }); renderHistory(); };
  renderHistoryList();
}
function renderHistoryList() {
  const h = S.hist; const box = $('#h-list'); if (!box) return;
  const q = h.q.trim().toLowerCase(); const qNum = q.replace(/[^\d]/g, '');
  const list = allTx().filter(t => {
    if (h.type !== 'all' && t.type !== h.type) return false;
    if (h.cat && t.kategori !== h.cat) return false;
    if (h.from && (!t.tanggal || t.tanggal < h.from)) return false;
    if (h.to && (!t.tanggal || t.tanggal > h.to)) return false;
    if (q) {
      const hay = `${t.catatan} ${t.kategori} ${t.metode}`.toLowerCase();
      if (!hay.includes(q) && !(qNum && String(Math.round(t.nominal)).includes(qNum))) return false;
    }
    return true;
  });
  if (!allTx().length) { box.innerHTML = emptyState('Riwayat masih kosong', 'Semua transaksi dari spreadsheet dan aplikasi akan muncul di sini.'); return; }
  if (!list.length) { box.innerHTML = emptyState('Tidak ada yang cocok', 'Coba kata kunci lain atau reset filter.', false); return; }
  const s = summarize(list);
  const shown = list.slice(0, h.limit);
  const groups = []; shown.forEach(t => { const g = groups[groups.length - 1]; if (g && g.d === t.tanggal) g.items.push(t); else groups.push({ d: t.tanggal, items: [t] }); });
  box.innerHTML = `<div class="result-info"><span>${list.length} transaksi</span><span><span class="down">+${compact(s.inc)}</span> · <span class="up">−${compact(s.exp)}</span>${s.tab ? ` · <span style="color:var(--blue)">🐷${compact(s.tab)}</span>` : ''}</span></div>` +
    groups.map(g => { const gs = summarize(g.items); return `<div class="tx-group"><div class="tx-day"><span>${esc(dayLabel(g.d))}</span><span class="num">${gs.net >= 0 ? '+' : '−'}${fmtRp(gs.net)}</span></div><div class="tx-list glass">${g.items.map(txRow).join('')}</div></div>`; }).join('') +
    (list.length > h.limit ? `<button class="btn btn-ghost btn-block" id="h-more">Tampilkan lebih banyak (${list.length - h.limit} lagi)</button>` : '');
  const more = $('#h-more'); if (more) more.onclick = () => { h.limit += 100; renderHistoryList(); };
}

/* ============================================================
   RENDER: ANALISIS (grafik SVG ringan, tanpa library)
   ============================================================ */
function niceMax(v) { if (v <= 0) return 1; const p = 10 ** Math.floor(Math.log10(v)); const m = v / p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p; }
function donutSVG(segs, size = 150, sw = 20) {
  const r = (size - sw) / 2, c = 2 * Math.PI * r, total = segs.reduce((a, s) => a + s.value, 0) || 1;
  const gap = segs.length > 1 ? 2.5 : 0; let off = 0;
  const arcs = segs.map(s => { const full = s.value / total * c; const len = Math.max(0.01, full - gap); const a = `<circle r="${r}" cx="${size / 2}" cy="${size / 2}" fill="none" stroke="${s.color}" stroke-width="${sw}" stroke-dasharray="${len} ${c - len}" stroke-dashoffset="${-off}"/>`; off += full; return a; }).join('');
  return `<svg viewBox="0 0 ${size} ${size}" width="100%" height="100%" style="transform:rotate(-90deg)"><circle r="${r}" cx="${size / 2}" cy="${size / 2}" fill="none" stroke="rgba(15,23,42,.06)" stroke-width="${sw}"/>${arcs}</svg>`;
}
function barsSVG(id, cfg) {
  S.charts[id] = cfg;
  const W = 340, H = cfg.height || 170, padL = 34, padB = 22, padT = 8, n = cfg.labels.length, ns = cfg.series.length;
  const max = niceMax(Math.max(0, ...cfg.series.flatMap(s => s.values)));
  const plotW = W - padL - 4, plotH = H - padB - padT, gw = plotW / Math.max(1, n);
  const bw = Math.max(2, Math.min(cfg.maxBar || 16, (gw * 0.72 - (ns - 1) * 2) / ns));
  let g = '';
  [0, .5, 1].forEach(f => { const y = padT + plotH - f * plotH; g += `<line x1="${padL}" x2="${W - 4}" y1="${y}" y2="${y}" stroke="rgba(15,23,42,${f === 0 ? .12 : .06})" stroke-dasharray="${f === 0 ? '' : '3 4'}"/><text x="${padL - 6}" y="${y + 3}" text-anchor="end">${f === 0 ? '0' : compact(max * f)}</text>`; });
  const step = Math.ceil(n / (cfg.maxLabels || 7));
  for (let i = 0; i < n; i++) {
    const gx = padL + i * gw; const inner = bw * ns + (ns - 1) * 2;
    cfg.series.forEach((s, k) => {
      const v = s.values[i] || 0; if (v <= 0) return;
      const h = Math.max(2, v / max * plotH); const x = gx + (gw - inner) / 2 + k * (bw + 2);
      g += `<rect class="bar" data-i="${i}" x="${x.toFixed(1)}" y="${(padT + plotH - h).toFixed(1)}" width="${bw.toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.min(4, bw / 2)}" fill="${s.color}" style="animation-delay:${Math.min(i * 12, 400)}ms"/>`;
    });
    if (i % step === 0 || i === n - 1 && n <= 12) g += `<text x="${(gx + gw / 2).toFixed(1)}" y="${H - 6}" text-anchor="middle">${esc(cfg.labels[i])}</text>`;
    g += `<rect class="hit" data-i="${i}" x="${gx.toFixed(1)}" y="0" width="${gw.toFixed(1)}" height="${H}" fill="transparent"/>`;
  }
  return `<div class="chart-tip" id="tip-${id}">${esc(cfg.hint || 'Ketuk batang untuk melihat detail')}</div><svg class="svg-bars" data-chart="${id}" viewBox="0 0 ${W} ${H}" width="100%">${g}</svg>`;
}
function bindCharts(root) {
  $$('svg[data-chart]', root).forEach(svg => {
    svg.onclick = (e) => {
      const hit = e.target.closest('[data-i]'); if (!hit) return;
      const i = +hit.dataset.i, cfg = S.charts[svg.dataset.chart];
      svg.classList.add('has-sel'); $$('rect.bar', svg).forEach(b => b.classList.toggle('sel', +b.dataset.i === i));
      $('#tip-' + svg.dataset.chart).innerHTML = `${esc(cfg.tipLabels[i])}: ` + cfg.series.map(s => `<span style="color:${s.color}">${cfg.series.length > 1 ? esc(s.name) + ' ' : ''}${fmtRp(s.values[i] || 0)}</span>`).join(' · ');
    };
  });
}
function monthsBack(endYmd, count) {
  const end = parseYmd(endYmd); const out = [];
  for (let k = count - 1; k >= 0; k--) { const d = new Date(end.getFullYear(), end.getMonth() - k, 1); out.push({ key: `${d.getFullYear()}-${pad(d.getMonth() + 1)}`, label: BLN[d.getMonth()], tip: `${BULAN[d.getMonth()]} ${d.getFullYear()}` }); }
  return out;
}

function renderStats() {
  const el = $('#v-stats');
  if (!S.data) { el.innerHTML = skeletonHome(); return; }
  const r = periodRange(); const txs = allTx(); const cur = txs.filter(t => inRange(t, r)); const s = summarize(cur);
  let html = periodChips();

  // 1) Pengeluaran per kategori
  const cats = Object.entries(s.byCat).sort((a, b) => b[1] - a[1]);
  html += `<div class="chart-card glass"><h4>Pengeluaran per kategori</h4><div class="sub">${esc(periodTitle(r))}</div>`;
  if (!cats.length) html += `<p class="muted" style="font-size:13.5px;margin:4px 0 6px">Belum ada pengeluaran di periode ini.</p>`;
  else {
    const top = cats.slice(0, 5); const rest = cats.slice(5).reduce((a, c) => a + c[1], 0);
    const segs = top.map(([k, v]) => ({ label: k, value: v, color: catColor(k) })); if (rest) segs.push({ label: 'Lainnya', value: rest, color: '#CBD5E1' });
    html += `<div class="donut-wrap"><div class="donut">${donutSVG(segs)}<div class="donut-center"><div><small>Total</small><b class="num">${compact(s.exp)}</b></div></div></div>
      <div class="legend">${segs.map(sg => `<div class="legend-row"><span class="dot" style="background:${sg.color}"></span><span>${esc(sg.label)}</span><b>${pct(sg.value / s.exp)}</b></div>`).join('')}</div></div>
      <div class="cat-bars">${cats.map(([k, v]) => `<div><div class="cat-bar-top"><span>${catEmoji(k)} ${esc(k)}</span><span class="num">${fmtRp(v)}</span></div><div class="bar-track"><div class="bar-fill" style="width:${(v / cats[0][1] * 100).toFixed(1)}%;background:${catColor(k)}"></div></div></div>`).join('')}</div>`;
  }
  html += `</div>`;

  // 2) Tren pengeluaran harian / bulanan
  const spanDays = daysBetween(r.from, r.to) + 1;
  const mode = S.trend === 'daily' && spanDays <= 92 ? 'daily' : 'monthly';
  html += `<div class="chart-card glass"><div class="chart-head"><div><h4>Tren pengeluaran</h4><div class="sub">${mode === 'daily' ? esc(periodTitle(r)) : '6 bulan terakhir'}${S.trend === 'daily' && mode !== 'daily' ? ' · periode terlalu panjang untuk harian' : ''}</div></div>
    <div class="mini-seg"><button data-trend="daily" class="${S.trend === 'daily' ? 'active' : ''}">Harian</button><button data-trend="monthly" class="${S.trend === 'monthly' ? 'active' : ''}">Bulanan</button></div></div>`;
  if (mode === 'daily') {
    const labels = [], tips = [], vals = [];
    for (let i = 0; i < spanDays; i++) { const d = addDays(parseYmd(r.from), i); const k = ymd(d); labels.push(spanDays <= 7 ? HARI[d.getDay()].slice(0, 3) : String(d.getDate())); tips.push(fmtDateLong(k)); vals.push(cur.filter(t => t.type === 'pengeluaran' && t.tanggal === k).reduce((a, t) => a + t.nominal, 0)); }
    html += barsSVG('trend', { labels, tipLabels: tips, series: [{ name: 'Pengeluaran', color: '#7C5CFF', values: vals }], maxBar: 22 });
  } else {
    const ms = monthsBack(r.to, 6);
    const vals = ms.map(m => txs.filter(t => t.type === 'pengeluaran' && (t.tanggal || '').startsWith(m.key)).reduce((a, t) => a + t.nominal, 0));
    html += barsSVG('trend', { labels: ms.map(m => m.label), tipLabels: ms.map(m => m.tip), series: [{ name: 'Pengeluaran', color: '#7C5CFF', values: vals }], maxBar: 28 });
  }
  html += `</div>`;

  // 3) Pemasukan vs pengeluaran
  const ms = monthsBack(r.to, 6);
  const sumM = (type, key) => txs.filter(t => t.type === type && (t.tanggal || '').startsWith(key)).reduce((a, t) => a + t.nominal, 0);
  const incV = ms.map(m => sumM('pemasukan', m.key)), expV = ms.map(m => sumM('pengeluaran', m.key)), tabV = ms.map(m => sumM('tabungan', m.key));
  const ioSeries = [{ name: 'Masuk', color: '#0FB9A6', values: incV }, { name: 'Keluar', color: '#F0527A', values: expV }];
  if (hasTab()) ioSeries.push({ name: 'Tabung', color: '#4F7CFF', values: tabV });
  html += `<div class="chart-card glass"><h4>Pemasukan vs pengeluaran${hasTab() ? ' & tabungan' : ''}</h4><div class="sub">6 bulan terakhir</div>
    ${barsSVG('inout', { labels: ms.map(m => m.label), tipLabels: ms.map(m => m.tip), series: ioSeries, maxBar: hasTab() ? 10 : 14 })}
    <div class="chart-legend"><span><span class="dot" style="background:#0FB9A6"></span>Pemasukan</span><span><span class="dot" style="background:#F0527A"></span>Pengeluaran</span>${hasTab() ? '<span><span class="dot" style="background:#4F7CFF"></span>Tabungan</span>' : ''}</div>
    <div class="insights" style="margin-top:14px">
      <div class="insight glass"><small>Periode ini masuk</small><b class="num down">${fmtRp(s.inc)}</b></div>
      <div class="insight glass"><small>Periode ini keluar</small><b class="num up">${fmtRp(s.exp)}</b></div>
    </div></div>`;

  el.innerHTML = html;
  bindPeriod(el); bindCharts(el);
  $$('[data-trend]', el).forEach(b => b.onclick = () => { S.trend = b.dataset.trend; renderStats(); });
}

/* ============================================================
   RENDER: SETELAN
   ============================================================ */
function setRow(ic, title, sub, attrs = '', cls = '') {
  return `<button class="set-row ${cls}" ${attrs}><span class="s-ic">${icon(ic)}</span><span class="s-main"><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span></button>`;
}
function renderSettings() {
  const el = $('#v-settings'); const m = meta();
  const last = S.lastSync ? new Date(S.lastSync) : null;
  const lastTxt = last ? `${last.getDate()} ${BLN[last.getMonth()]} ${pad(last.getHours())}:${pad(last.getMinutes())}` : 'belum pernah';
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent); const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  el.innerHTML = `
    <div class="set-group glass">
      ${setRow('table', esc(S.demo ? 'Mode demo (data contoh)' : (m.spreadsheet || 'Spreadsheet')), S.demo ? 'Data hanya tersimpan di HP ini' : `Terakhir sinkron: ${lastTxt}`)}
      ${setRow('refresh', 'Sinkronkan sekarang', 'Ambil data terbaru dari spreadsheet', 'data-set="sync"')}
      ${setRow('link', 'Cek struktur kolom', 'Lihat kolom sheet yang dikenali aplikasi', 'data-set="config"')}
      <div id="config-box"></div>
    </div>
    <div class="set-group glass">
      ${setRow('sparkle', 'Scan struk otomatis', m.scanEnabled ? 'Aktif — tekan “Foto struk” saat menambah transaksi' : 'Belum aktif — isi GEMINI_API_KEY (lihat panduan)')}
      ${setRow('inbox', 'Antrean offline', S.queue.length ? `${S.queue.length} transaksi menunggu dikirim${S.queue.some(q => q.error) ? ' · ada yang gagal' : ''}` : 'Kosong — semua sudah tersimpan', S.queue.length ? 'data-set="queue"' : '')}
    </div>
    <div class="set-group glass">
      ${S.installEvt ? setRow('download', 'Pasang aplikasi', 'Tambahkan DompetKu ke layar utama', 'data-set="install"') : ''}
      ${!standalone && isIOS ? setRow('download', 'Pasang di iPhone', 'Ketuk tombol Bagikan di Safari → “Tambah ke Layar Utama”') : ''}
      ${setRow('lock', 'Ubah PIN', 'PIN untuk membuka aplikasi di HP ini', 'data-set="pin"')}
      ${setRow('lock', 'Kunci sekarang', '', 'data-set="lock"')}
    </div>
    <div class="set-group glass">
      ${setRow('logout', S.demo ? 'Keluar dari mode demo' : 'Putuskan koneksi', S.demo ? 'Hubungkan ke spreadsheet asli' : 'Hapus kunci & cache dari HP ini (data di spreadsheet aman)', 'data-set="logout"', 'danger')}
    </div>
    <p class="version">DompetKu v${APP_VERSION}</p>`;
  $$('[data-set]', el).forEach(b => b.onclick = () => settingsAction(b.dataset.set));
}
async function settingsAction(a) {
  if (a === 'sync') { await syncQueue(); return loadData({ silent: false }); }
  if (a === 'config') {
    const box = $('#config-box'); box.innerHTML = `<div style="padding:14px 16px"><div class="skeleton" style="height:120px"></div></div>`;
    try {
      const c = await api('config');
      const label = { tanggal: 'Tanggal', jenis: 'Jenis', nominal: 'Nominal', kategori: 'Kategori', metode: 'Metode', catatan: 'Catatan', id: 'ID' };
      box.innerHTML = Object.entries(c.sheets).map(([k, sh]) => `<div style="padding:12px 16px;border-top:1px solid var(--line)"><b style="font-size:14px">Sheet “${esc(sh.name)}”</b>
        <small class="muted" style="display:block;font-size:12px;margin-bottom:6px">Header di baris ${sh.headerRow} · ${sh.dataRows} baris data</small>
        <table class="map-table">${Object.entries(label).filter(([f]) => f !== 'jenis' || c.mode === 'single').map(([f, l]) => `<tr><td>${l}</td><td class="${sh.columns[f] ? '' : 'miss'}">${sh.columns[f] ? '“' + esc(sh.columns[f]) + '”' : 'tidak ada'}</td></tr>`).join('')}</table></div>`).join('');
    } catch (e) { box.innerHTML = `<p class="form-error" style="padding:12px 16px">${esc(e.message)}</p>`; }
  }
  if (a === 'queue') {
    const ok = await confirmModal({ title: 'Antrean offline', text: `${S.queue.length} transaksi belum terkirim. Kirim ulang sekarang? (Pilih “Buang” untuk menghapus antrean.)`, ok: 'Kirim ulang', cancel: 'Buang', danger: false, icon: 'inbox' });
    if (ok) { S.queue.forEach(q => delete q.error); store.set('queue', S.queue); await syncQueue(); }
    else if (ok === false && await confirmModal({ title: 'Buang antrean?', text: 'Transaksi di antrean akan hilang dan tidak masuk spreadsheet.', ok: 'Buang' })) { S.queue = []; store.set('queue', S.queue); onData(); toast('Antrean dibuang', 'info'); }
    renderSettings();
  }
  if (a === 'install' && S.installEvt) { S.installEvt.prompt(); S.installEvt = null; renderSettings(); }
  if (a === 'pin') showLock('create');
  if (a === 'lock') showLock(store.get('pin') ? 'unlock' : 'create');
  if (a === 'logout') {
    if (!await confirmModal({ title: S.demo ? 'Keluar dari demo?' : 'Putuskan koneksi?', text: S.demo ? 'Data contoh akan dihapus.' : 'Kunci, PIN, dan cache di HP ini akan dihapus. Data di spreadsheet tetap aman.', ok: S.demo ? 'Keluar' : 'Putuskan', icon: 'logout' })) return;
    if (S.queue.length && !S.demo && !await confirmModal({ title: 'Masih ada antrean', text: `${S.queue.length} transaksi belum terkirim dan akan hilang. Tetap lanjut?`, ok: 'Lanjut' })) return;
    ['cfg', 'cache', 'queue', 'pin', 'demo', 'demoData', 'lastSync', 'customCats'].forEach(store.del);
    location.reload();
  }
}

/* ============================================================
   NAVIGASI
   ============================================================ */
const TITLES = { home: 'Beranda', history: 'Riwayat', stats: 'Analisis', settings: 'Setelan' };
function goto(view) {
  S.view = view;
  $$('.view').forEach(v => v.classList.toggle('active', v.id === 'v-' + view));
  $$('.bottomnav [data-view]').forEach(b => b.classList.toggle('active', b.dataset.view === view));
  $('#view-title').textContent = TITLES[view];
  window.scrollTo({ top: 0 });
  renderView(view);
}
function renderView(v) { ({ home: renderHome, history: renderHistory, stats: renderStats, settings: renderSettings })[v](); }
function renderAll() { renderView(S.view); }

/* ============================================================
   SHEET TAMBAH / EDIT
   ============================================================ */
let openSheetEl = null;
function openSheet(el) {
  if (openSheetEl && openSheetEl !== el) openSheetEl.classList.remove('show');
  openSheetEl = el; el.classList.add('show'); el.scrollTop = 0;
  $('#backdrop').classList.add('show'); document.body.style.overflow = 'hidden';
}
function closeSheet() {
  if (!openSheetEl) return;
  openSheetEl.classList.remove('show'); openSheetEl = null;
  $('#backdrop').classList.remove('show'); document.body.style.overflow = '';
}
function enableSwipeClose(sheet) {
  let y0 = null, dy = 0;
  sheet.addEventListener('touchstart', (e) => { if (sheet.scrollTop > 0 || !e.target.closest('.sheet-handle,.sheet-head,.detail-amt')) return; y0 = e.touches[0].clientY; dy = 0; sheet.style.transition = 'none'; }, { passive: true });
  sheet.addEventListener('touchmove', (e) => { if (y0 == null) return; dy = Math.max(0, e.touches[0].clientY - y0); sheet.style.transform = `translateY(${dy}px)`; }, { passive: true });
  sheet.addEventListener('touchend', () => { if (y0 == null) return; sheet.style.transition = ''; sheet.style.transform = ''; if (dy > 110) closeSheet(); y0 = null; });
}

function openAdd(type = 'pengeluaran', tx = null) {
  S.editing = tx;
  S.form = {
    type: tx ? tx.type : type,
    kategori: tx ? tx.kategori : '',
    metode: tx ? tx.metode : store.get('lastMetode', 'Tunai'),
    showAllCats: false
  };
  $('#add-title').textContent = tx ? 'Edit Transaksi' : 'Tambah Transaksi';
  $('#in-amount').value = tx ? fmtNum(tx.nominal) : '';
  $('#in-date').value = tx ? tx.tanggal : ymd(today());
  $('#in-note').value = tx ? tx.catatan : '';
  $('#scan-status').classList.add('hidden');
  $('.scan-row').classList.toggle('hidden', !!tx);
  ['#err-amount', '#err-cat'].forEach(s => $(s).textContent = '');
  $('#amount-box').classList.remove('err');
  $('#new-cat').classList.add('hidden');
  renderForm();
  openSheet($('#sheet-add'));
  if (!tx) setTimeout(() => $('#in-amount').focus({ preventScroll: true }), 380);
}
function renderForm() {
  const f = S.form; const types = typeList(); const idx = Math.max(0, types.indexOf(f.type));
  const seg = $('#seg-type');
  seg.innerHTML = types.map(t => `<button type="button" data-type="${t}" class="${t === f.type ? 'active' : ''}">${TYPE_INFO[t].label}</button>`).join('') + '<span class="seg-glider"></span>';
  seg.style.setProperty('--n', types.length); seg.style.setProperty('--i', idx);
  const btn = $('#btn-save'); btn.classList.remove('income', 'save'); if (TYPE_INFO[f.type].btn) btn.classList.add(TYPE_INFO[f.type].btn);
  btn.textContent = S.editing ? 'Simpan Perubahan' : 'Simpan ' + TYPE_INFO[f.type].label;
  $('#cat-label').textContent = f.type === 'tabungan' ? 'Tujuan tabungan' : 'Kategori';
  // nominal cepat
  const quick = f.type === 'pemasukan' ? [100000, 500000, 1000000, 5000000] : f.type === 'tabungan' ? [100000, 250000, 500000, 1000000] : [10000, 20000, 50000, 100000];
  $('#quick-amounts').innerHTML = quick.map(q => `<button type="button" class="chip" data-q="${q}">${compact(q)}</button>`).join('');
  // kategori
  let cats = categoriesFor(f.type);
  if (f.kategori && !cats.includes(f.kategori)) cats = [f.kategori, ...cats];
  const LIMIT = 9; const many = cats.length > LIMIT + 1;
  const visible = many && !f.showAllCats ? cats.slice(0, LIMIT) : cats;
  if (many && !f.showAllCats && f.kategori && !visible.includes(f.kategori)) visible.push(f.kategori);
  const fixed = (meta().fixedCategories || {})[f.type];
  $('#chips-cat').innerHTML = visible.map(c => `<button type="button" class="chip ${c === f.kategori ? 'active' : ''}" data-cat="${esc(c)}"><span class="e">${f.type === 'tabungan' ? '🐷' : catEmoji(c, f.type)}</span>${esc(c)}</button>`).join('') +
    (many ? `<button type="button" class="chip add" data-more>${f.showAllCats ? 'Sembunyikan' : `Semua (${cats.length})`}</button>` : '') +
    (fixed ? '' : `<button type="button" class="chip add" data-newcat>+ Baru</button>`);
  $('#cat-hint').textContent = fixed ? (f.type === 'tabungan' ? 'Tujuan diatur di sheet Tabungan.' : 'Kategori diatur di sheet Pengaturan agar cocok dengan anggaran.') : '';
  // metode
  const m = meta();
  $('#metode-wrap').classList.toggle('hidden', !m.hasMetode);
  const mets = [...new Set([...(m.metode || []), ...(f.metode ? [f.metode] : [])])];
  $('#chips-metode').innerHTML = mets.map(x => `<button type="button" class="chip ${x === f.metode ? 'active' : ''}" data-met="${esc(x)}">${esc(x)}</button>`).join('');
  syncDateChips();
}
function syncDateChips() {
  const v = $('#in-date').value;
  $$('#chips-date .chip').forEach(c => c.classList.toggle('active', v === ymd(addDays(today(), +c.dataset.d))));
}
function amountValue() { return parseInt(($('#in-amount').value || '').replace(/\D/g, ''), 10) || 0; }
function flash(el) { el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); }

function bindForm() {
  $('#seg-type').onclick = (e) => { const b = e.target.closest('[data-type]'); if (!b || b.dataset.type === S.form.type) return; S.form.type = b.dataset.type; S.form.kategori = ''; S.form.showAllCats = false; renderForm(); };
  const amt = $('#in-amount');
  amt.oninput = () => {
    const digits = amt.value.replace(/\D/g, '').replace(/^0+/, '').slice(0, 13);
    amt.value = digits ? Number(digits).toLocaleString('id-ID') : '';
    $('#amount-box').classList.remove('err'); $('#err-amount').textContent = '';
  };
  $('#quick-amounts').onclick = (e) => { const b = e.target.closest('[data-q]'); if (!b) return; amt.value = fmtNum(+b.dataset.q); amt.dispatchEvent(new Event('input')); flash($('#amount-box')); };
  $('#chips-cat').onclick = (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-more')) { S.form.showAllCats = !S.form.showAllCats; return renderForm(); }
    if (b.hasAttribute('data-newcat')) { $('#new-cat').classList.remove('hidden'); $('#in-newcat').value = ''; return $('#in-newcat').focus(); }
    S.form.kategori = b.dataset.cat; $('#err-cat').textContent = ''; renderForm();
  };
  const useNewCat = () => {
    const v = $('#in-newcat').value.trim().replace(/\s+/g, ' '); if (!v) return;
    const cc = store.get('customCats', {}); cc[S.form.type] = cc[S.form.type] || [];
    if (!cc[S.form.type].includes(v)) cc[S.form.type].push(v); store.set('customCats', cc);
    S.form.kategori = v; $('#new-cat').classList.add('hidden'); $('#err-cat').textContent = ''; renderForm();
  };
  $('#btn-newcat-ok').onclick = useNewCat;
  $('#in-newcat').onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); useNewCat(); } };
  $('#chips-metode').onclick = (e) => { const b = e.target.closest('[data-met]'); if (!b) return; S.form.metode = S.form.metode === b.dataset.met ? '' : b.dataset.met; renderForm(); };
  $('#chips-date').onclick = (e) => { const b = e.target.closest('[data-d]'); if (!b) return; $('#in-date').value = ymd(addDays(today(), +b.dataset.d)); syncDateChips(); };
  $('#in-date').onchange = syncDateChips;
  $('#form-add').onsubmit = submitForm;
  $('#btn-scan-cam').onclick = () => startScan('#file-cam');
  $('#btn-scan-gal').onclick = () => startScan('#file-gal');
  ['#file-cam', '#file-gal'].forEach(s => $(s).onchange = (e) => { const file = e.target.files[0]; e.target.value = ''; if (file) handleScan(file); });
}

async function submitForm(e) {
  e.preventDefault();
  const nominal = amountValue(); const f = S.form; let ok = true;
  if (!nominal || nominal <= 0) { $('#err-amount').textContent = 'Nominal wajib diisi dan harus lebih dari 0.'; const b = $('#amount-box'); b.classList.remove('err'); void b.offsetWidth; b.classList.add('err'); ok = false; }
  if (!f.kategori) { $('#err-cat').textContent = 'Pilih kategori dulu.'; ok = false; }
  const tanggal = $('#in-date').value;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(tanggal)) { toast('Tanggal tidak valid.', 'error'); ok = false; }
  if (!ok) { if (navigator.vibrate) navigator.vibrate(60); return; }
  const payload = { type: f.type, nominal, kategori: f.kategori, metode: meta().hasMetode ? (f.metode || '') : '', tanggal, catatan: $('#in-note').value.trim() };
  if (f.metode) store.set('lastMetode', f.metode);

  if (S.editing) {
    const old = S.editing; const btn = $('#btn-save'); btn.disabled = true; btn.innerHTML = '<span class="spinner" style="border-color:rgba(255,255,255,.4);border-top-color:#fff"></span> Menyimpan…';
    try {
      if (old.pending) { // masih di antrean: ubah di antrean saja
        const q = S.queue.find(x => x.payload.id === old.id); if (q) { q.payload = { ...payload, id: old.id }; delete q.error; store.set('queue', S.queue); }
      } else {
        await api('update', { ...payload, id: old.id, originalType: old.type });
        const i = S.data.transactions.findIndex(t => t.id === old.id);
        if (i >= 0) S.data.transactions[i] = { ...payload, id: old.id };
        S.data.transactions.sort((a, b) => (b.tanggal || '').localeCompare(a.tanggal || '')); store.set('cache', S.data);
      }
      closeSheet(); onData(); toast('Perubahan tersimpan ✓', 'success');
      if (old.pending) syncQueue();
    } catch (err) {
      toast(err.network ? 'Butuh koneksi internet untuk mengedit.' : 'Gagal menyimpan: ' + err.message, 'error');
    } finally { btn.disabled = false; renderForm(); }
    return;
  }
  // Tambah: langsung masuk antrean → tutup form → kirim di latar (cepat & aman saat sinyal lemah)
  payload.id = genId();
  enqueue('add', payload);
  closeSheet(); onData();
  if (navigator.vibrate) navigator.vibrate(18);
  if (navigator.onLine === false && !S.demo) toast('Offline — disimpan di HP, dikirim otomatis saat online', 'warn');
  syncQueue();
}

/* ---------------- Scan struk ---------------- */
function startScan(sel) {
  const m = meta();
  if (!S.demo && !m.scanEnabled) { scanStatus('err', 'Fitur scan belum aktif. Isi GEMINI_API_KEY di Apps Script (lihat panduan langkah 5).'); return; }
  if (navigator.onLine === false && !S.demo) { scanStatus('err', 'Scan butuh koneksi internet. Isi nominal secara manual.'); return; }
  $(sel).click();
}
function scanStatus(kind, html, img) {
  const el = $('#scan-status'); el.className = 'scan-status ' + (kind || ''); el.classList.remove('hidden');
  el.innerHTML = (img ? `<img src="${img}" alt="">` : '') + (kind === 'load' ? '<span class="spinner"></span>' : '') + `<span>${html}</span>`;
}
async function compressImage(file, maxSide = 1600, quality = .8) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
    const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * scale); c.height = Math.round(img.naturalHeight * scale);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    const dataUrl = c.toDataURL('image/jpeg', quality);
    return { dataUrl, base64: dataUrl.split(',')[1], thumb: c.toDataURL('image/jpeg', .5) };
  } finally { URL.revokeObjectURL(url); }
}
async function handleScan(file) {
  if (S.form.type !== 'pengeluaran') { S.form.type = 'pengeluaran'; S.form.kategori = ''; renderForm(); }
  let img;
  try { img = await compressImage(file); } catch { return scanStatus('err', 'Foto tidak bisa dibaca. Coba foto ulang.'); }
  scanStatus('load', 'Membaca struk…', img.thumb);
  try {
    const r = await api('scan', { image: img.base64, mime: 'image/jpeg', categories: categoriesFor('pengeluaran'), metode: meta().metode });
    $('#in-amount').value = fmtNum(r.nominal); $('#in-amount').dispatchEvent(new Event('input')); flash($('#amount-box'));
    if (r.tanggal) { $('#in-date').value = r.tanggal; syncDateChips(); flash($('#in-date')); }
    if (r.kategori) S.form.kategori = r.kategori;
    if (r.metode && meta().hasMetode) S.form.metode = r.metode;
    if (r.catatan && !$('#in-note').value) { $('#in-note').value = r.catatan; flash($('#in-note')); }
    renderForm();
    if (r.kategori) { const c = $(`#chips-cat [data-cat="${CSS.escape(r.kategori)}"]`); if (c) flash(c); }
    scanStatus('ok', `Terbaca <b>${fmtRp(r.nominal)}</b>${r.toko ? ' · ' + esc(r.toko) : ''}. Cek dulu, lalu Simpan.`, img.thumb);
  } catch (e) {
    scanStatus('err', esc(e.network ? 'Koneksi terputus saat membaca struk. Coba lagi atau isi manual.' : e.message), img.thumb);
  }
}

/* ---------------- Detail, edit, hapus ---------------- */
function openDetail(id) {
  const t = allTx().find(x => x.id === id); if (!t) return;
  const col = catColor(t.kategori || 'Tanpa kategori');
  $('#detail-body').innerHTML = `
    <div class="detail-amt"><span class="tx-ic" style="background:${t.type === 'tabungan' ? '#4F7CFF1F' : col + '1F'}">${txEmoji(t)}</span>
      <small class="muted">${TYPE_INFO[t.type].label}</small>
      <b class="num ${t.type === 'pemasukan' ? 'down' : ''}" style="${t.type === 'tabungan' ? 'color:var(--blue)' : ''}">${TYPE_INFO[t.type].sign}${fmtRp(t.nominal)}</b></div>
    <div class="detail-list glass">
      <div><span>${t.type === 'tabungan' ? 'Tujuan' : 'Kategori'}</span><b>${esc(t.kategori || '—')}</b></div>
      <div><span>Tanggal</span><b>${esc(fmtDateLong(t.tanggal))}</b></div>
      ${t.metode ? `<div><span>Metode</span><b>${esc(t.metode)}</b></div>` : ''}
      <div><span>Catatan</span><b>${esc(t.catatan || '—')}</b></div>
      ${t.pending ? `<div><span>Status</span><b style="color:var(--warn)">${t.failed ? 'Gagal terkirim — cek Setelan' : 'Menunggu terkirim'}</b></div>` : ''}
    </div>
    <div class="detail-actions">
      <button class="btn btn-ghost" id="d-edit">${icon('edit')} Edit</button>
      <button class="btn btn-del" id="d-del">${icon('trash')} Hapus</button>
    </div>`;
  $('#d-edit').onclick = () => openAdd(t.type, t);
  $('#d-del').onclick = () => deleteTx(t);
  openSheet($('#sheet-detail'));
}
async function deleteTx(t) {
  const ok = await confirmModal({ title: 'Hapus transaksi ini?', text: `${TYPE_INFO[t.type].label} ${fmtRp(t.nominal)} (${t.catatan || t.kategori}) akan dihapus permanen dari spreadsheet.`, ok: 'Hapus' });
  if (!ok) return;
  if (t.pending) {
    S.queue = S.queue.filter(q => q.payload.id !== t.id); store.set('queue', S.queue);
    closeSheet(); onData(); return toast('Transaksi dihapus', 'success');
  }
  const btn = $('#d-del'); btn.disabled = true; btn.innerHTML = '<span class="spinner" style="border-color:rgba(240,82,122,.3);border-top-color:var(--expense)"></span> Menghapus…';
  try {
    await api('delete', { id: t.id, type: t.type });
    S.data.transactions = S.data.transactions.filter(x => x.id !== t.id); store.set('cache', S.data);
    closeSheet(); onData(); toast('Transaksi dihapus dari spreadsheet', 'success');
  } catch (e) {
    toast(e.network ? 'Butuh koneksi internet untuk menghapus.' : 'Gagal menghapus: ' + e.message, 'error');
    btn.disabled = false; btn.innerHTML = icon('trash') + ' Hapus';
  }
}

/* ---------------- Modal & toast ---------------- */
function confirmModal({ title, text, ok = 'Hapus', cancel = 'Batal', danger = true, icon: ic = 'trash' }) {
  return new Promise(resolve => {
    const m = $('#modal');
    $('#modal-title').textContent = title; $('#modal-text').textContent = text;
    $('#modal-icon').innerHTML = icon(ic);
    $('#modal-icon').style.cssText = danger ? '' : 'background:rgba(124,92,255,.12);color:var(--violet)';
    const okB = $('#modal-ok'), cB = $('#modal-cancel');
    okB.textContent = ok; cB.textContent = cancel; okB.className = 'btn ' + (danger ? 'btn-danger' : 'btn-primary');
    m.classList.add('show');
    const done = (v) => { m.classList.remove('show'); okB.onclick = cB.onclick = m.onclick = null; resolve(v); };
    okB.onclick = () => done(true); cB.onclick = () => done(false);
    m.onclick = (e) => { if (e.target === m) done(null); };
  });
}
function toast(msg, type = 'info') {
  const ic = { success: 'check', error: 'x', warn: 'cloud', info: 'alert' }[type];
  const el = document.createElement('div');
  el.className = 'toast ' + type; el.innerHTML = `<span class="t-ic">${icon(ic)}</span><span>${esc(msg)}</span>`;
  const box = $('#toasts'); box.appendChild(el);
  while (box.children.length > 3) box.firstChild.remove();
  const t = setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 300); }, type === 'error' ? 4500 : 2600);
  el.onclick = () => { clearTimeout(t); el.remove(); };
}

/* ============================================================
   PIN
   ============================================================ */
async function hashPin(pin) {
  const txt = 'dompetku:' + pin;
  if (crypto.subtle) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(txt));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
  }
  let h = 5381; for (const c of txt) h = ((h << 5) + h + c.charCodeAt(0)) >>> 0; return 'x' + h;
}
const PIN_LEN = 6;
let lockState = { mode: 'unlock', entry: '', first: '', fails: 0, until: 0, after: null };
function showLock(mode, after) {
  lockState = { ...lockState, mode, entry: '', first: '', after: after || null };
  $('#screen-main').classList.add('hidden'); $('#screen-setup').classList.add('hidden'); closeSheet();
  $('#screen-lock').classList.remove('hidden');
  $$('#pin-dots i').forEach((d, i) => d.classList.toggle('off', i >= PIN_LEN));
  updateLockUI();
}
function updateLockUI() {
  const st = lockState;
  $('#lock-title').textContent = st.mode === 'create' ? (st.first ? 'Ulangi PIN' : 'Buat PIN 6 angka') : 'Masukkan PIN';
  $('#lock-sub').textContent = st.mode === 'create' ? 'PIN mengunci aplikasi di HP ini.' : 'Selamat datang kembali 👋';
  $$('#pin-dots i').forEach((d, i) => d.classList.toggle('on', i < st.entry.length));
  const aux = $('#key-aux');
  aux.textContent = st.mode === 'unlock' ? 'Lupa?' : (store.get('pin') ? 'Batal' : '');
}
async function pinKey(k) {
  const st = lockState;
  if (Date.now() < st.until) { $('#lock-error').textContent = `Tunggu ${Math.ceil((st.until - Date.now()) / 1000)} detik.`; return; }
  $('#lock-error').textContent = '';
  if (k === 'del') { st.entry = st.entry.slice(0, -1); return updateLockUI(); }
  if (k === 'skip') {
    if (st.mode === 'unlock') {
      if (await confirmModal({ title: 'Lupa PIN?', text: 'Aplikasi akan direset dan kamu perlu memasukkan kode koneksi lagi. Data di spreadsheet tetap aman.', ok: 'Reset', icon: 'lock' })) {
        ['cfg', 'cache', 'queue', 'pin', 'demo', 'demoData', 'lastSync'].forEach(store.del); location.reload();
      }
    } else if (store.get('pin')) enterApp();
    return;
  }
  if (st.entry.length >= PIN_LEN) return;
  st.entry += k; updateLockUI();
  if (st.entry.length < PIN_LEN) return;
  await new Promise(r => setTimeout(r, 120));
  if (st.mode === 'create') {
    if (!st.first) { st.first = st.entry; st.entry = ''; return updateLockUI(); }
    if (st.first !== st.entry) { shakePin('PIN tidak sama. Ulangi dari awal.'); st.first = ''; st.entry = ''; return updateLockUI(); }
    store.set('pin', await hashPin(st.entry)); toast('PIN tersimpan', 'success'); enterApp();
  } else {
    if (await hashPin(st.entry) === store.get('pin')) { st.fails = 0; enterApp(); }
    else {
      st.fails++; st.entry = '';
      if (st.fails >= 5) { st.until = Date.now() + 30000; st.fails = 0; shakePin('Terlalu banyak salah. Tunggu 30 detik.'); }
      else shakePin(`PIN salah (${5 - st.fails} percobaan lagi).`);
      updateLockUI();
    }
  }
}
function shakePin(msg) { const d = $('#pin-dots'); d.classList.remove('shake'); void d.offsetWidth; d.classList.add('shake'); $('#lock-error').textContent = msg; if (navigator.vibrate) navigator.vibrate([40, 40, 40]); }

/* ============================================================
   SETUP / KONEKSI
   ============================================================ */
function parseConnection() {
  const code = $('#in-code').value.trim();
  if (code) {
    const m = code.match(/DK1\.([A-Za-z0-9_\-=]+)/);
    if (!m) throw new Error('Kode koneksi tidak dikenali. Pastikan menyalin seluruh baris yang diawali DK1.');
    let b64 = m[1].replace(/-/g, '+').replace(/_/g, '/'); while (b64.length % 4) b64 += '=';
    const o = JSON.parse(atob(b64)); return { url: o.u, token: o.k };
  }
  const url = $('#in-url').value.trim(), token = $('#in-token').value.trim();
  if (!url || !token) throw new Error('Isi kode koneksi, atau URL dan kunci rahasia.');
  if (!/^https:\/\/script\.google(usercontent)?\.com\/.+\/exec/.test(url)) throw new Error('URL harus URL Aplikasi Web Apps Script yang berakhiran /exec.');
  return { url, token };
}
async function connect() {
  const err = $('#setup-error'); err.textContent = '';
  const btn = $('#btn-connect');
  let cfg;
  try { cfg = parseConnection(); } catch (e) { err.textContent = e.message; return; }
  btn.disabled = true; btn.innerHTML = '<span class="spinner" style="border-color:rgba(255,255,255,.4);border-top-color:#fff"></span> Menghubungkan…';
  S.cfg = cfg; S.demo = false;
  try {
    const d = await api('list');
    store.set('cfg', cfg); store.set('demo', false);
    S.data = d; store.set('cache', d); S.lastSync = Date.now(); store.set('lastSync', S.lastSync);
    toast(`Terhubung ke “${d.meta.spreadsheet}” · ${d.transactions.length} transaksi terbaca`, 'success');
    showLock('create');
  } catch (e) {
    S.cfg = null; err.textContent = e.code === 'AUTH' ? 'Kunci rahasia salah.' : e.message;
  } finally { btn.disabled = false; btn.textContent = 'Hubungkan'; }
}
async function startDemo() {
  S.demo = true; store.set('demo', true); S.cfg = null;
  S.data = await demoApi('list'); store.set('cache', S.data);
  enterApp();
  toast('Mode demo: data contoh, tidak terhubung ke spreadsheet', 'info');
}

/* ============================================================
   MULAI
   ============================================================ */
function greet() { const h = new Date().getHours(); return h < 11 ? 'Selamat pagi' : h < 15 ? 'Selamat siang' : h < 18 ? 'Selamat sore' : 'Selamat malam'; }
function enterApp() {
  $('#screen-lock').classList.add('hidden'); $('#screen-setup').classList.add('hidden');
  $('#screen-main').classList.remove('hidden');
  $('#greet').textContent = greet() + ' 👋';
  onData();
  const after = lockState.after; lockState.after = null;
  if (after) after();
  if (!S.demo) { syncQueue(); if (!S.lastSync || Date.now() - S.lastSync > 15000) loadData(); }
  const params = new URLSearchParams(location.search);
  if (params.get('add')) { history.replaceState(null, '', location.pathname); setTimeout(() => openAdd(typeList().includes(params.get('add')) ? params.get('add') : 'pengeluaran'), 250); }
}

function init() {
  fillIcons();
  $('#btn-refresh').innerHTML = icon('refresh');
  $$('[data-close]').forEach(b => b.innerHTML = icon('x'));
  // Navigasi
  $('#bottomnav').onclick = (e) => { const b = e.target.closest('[data-view]'); if (b) goto(b.dataset.view); };
  $('#fab').onclick = () => openAdd('pengeluaran');
  $('#btn-refresh').onclick = async () => { await syncQueue(); loadData({ silent: false }); };
  $('#backdrop').onclick = closeSheet;
  $$('[data-close]').forEach(b => b.onclick = closeSheet);
  enableSwipeClose($('#sheet-add')); enableSwipeClose($('#sheet-detail'));
  // Delegasi klik di area tampilan
  $('#views').addEventListener('click', (e) => {
    const tx = e.target.closest('.tx'); if (tx) return openDetail(tx.dataset.id);
    if (e.target.closest('[data-act="add"]')) return openAdd('pengeluaran');
    const g = e.target.closest('[data-goto]'); if (g) goto(g.dataset.goto);
  });
  bindForm();
  // Setup
  $('#btn-manual').onclick = () => $('#manual-fields').classList.toggle('hidden');
  $('#btn-connect').onclick = connect;
  $('#btn-demo').onclick = startDemo;
  // Keypad PIN
  $('#keypad').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; pinKey(b.dataset.k || b.textContent.trim()); };
  document.addEventListener('keydown', (e) => {
    if ($('#screen-lock').classList.contains('hidden')) { if (e.key === 'Escape') closeSheet(); return; }
    if (/^\d$/.test(e.key)) pinKey(e.key); else if (e.key === 'Backspace') pinKey('del');
  });
  // Online/offline & kunci otomatis
  window.addEventListener('online', () => { toast('Kembali online', 'success'); syncQueue(); });
  window.addEventListener('offline', () => toast('Kamu sedang offline. Transaksi baru akan diantrekan.', 'warn'));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { S.hiddenAt = Date.now(); return; }
    const away = Date.now() - S.hiddenAt;
    if (S.hiddenAt && away > 60000 && store.get('pin') && $('#screen-lock').classList.contains('hidden') && !$('#screen-main').classList.contains('hidden')) showLock('unlock');
    else if (!S.demo && S.cfg && away > 300000) { syncQueue(); loadData(); }
  });
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); S.installEvt = e; if (S.view === 'settings') renderSettings(); });
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => { });

  // Layar awal
  if (!S.cfg && !S.demo) { $('#screen-setup').classList.remove('hidden'); return; }
  if (S.demo && !store.get('pin')) return enterApp();
  if (!store.get('pin')) return showLock('create');
  showLock('unlock');
}
document.addEventListener('DOMContentLoaded', init);
