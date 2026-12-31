// Dev seed fixture for JJ SupportDesk.
// Placeholder vocabulary pending Jeff's real lists (Q6, chased 28 Dec
// 2026): products, customers, tags and issue text mirror the mockups in
// design/mockups/ so demo data matches the design evidence. All data is
// synthetic; no real customer information (risk R10).
// Idempotent: does nothing if the database already has rows.

const NOW = '2026-12-29T00:00:00Z';

const VOCABULARIES = {
  'vocab.type': ['problem', 'wish', 'question', 'feedback'],
  'vocab.category': ['critical', 'irritating', 'improvement', 'nice-if', 'off-topic', 'other'],
  'vocab.fix_kind': ['engineering-fix', 'published-workaround', 'better-documentation', 'other'],
  'vocab.close_reason': ['resolved', 'duplicate', 'no-repro', 'wont-fix', 'other'],
  'vocab.cohort': ['beta', 'release', 'internal', 'other'],
  'vocab.source': ['email', 'phone', 'meeting', 'in-app', 'other'],
  'vocab.tags': [
    'dll', '64-bit', 'installer', 'activation', 'connector',
    'device-library', 'update', 'csv', 'network', 'performance',
  ],
  'counter.customer': 4,
  'counter.product': 4,
  'counter.item': 5,
};

const CUSTOMERS = [
  { id: 'CUS-0001', name: 'Acme Tools', cohort: 'release' },
  { id: 'CUS-0002', name: 'Northfield Pumps', cohort: 'release' },
  { id: 'CUS-0003', name: 'Delta Marine', cohort: 'beta' },
  { id: 'CUS-0004', name: 'Westbrook Foods', cohort: 'other' },
];

const CONTACTS = [
  { customer_id: 'CUS-0001', name: 'Sam Example', email: 'sam@acmetools.co.uk' },
  { customer_id: 'CUS-0002', name: 'Northfield Ops', email: 'ops@northfieldpumps.example' },
];

const PRODUCTS = [
  { id: 'PRD-0001', name: 'Flow Bridge', components: ['Connector', 'Device Library', 'Config Tool'] },
  { id: 'PRD-0002', name: 'Report Builder', components: ['Designer', 'CSV Export'] },
  { id: 'PRD-0003', name: 'Legacy Link', components: null },
  { id: 'PRD-0004', name: 'Other', components: null },
];

const ITEMS = [
  {
    id: 'ITM-0001', type: 'problem', title: 'Generated DLL not found on 64-bit hosts',
    customer_id: 'CUS-0001', product_id: 'PRD-0001', component: 'Device Library',
    symptoms: 'Generated library name not found when the host is 64-bit.',
    details: 'Reported by email after update to v2.4.',
    tags: ['dll', '64-bit'], category: 'critical', status: 'investigating',
    source: 'email',
  },
  {
    id: 'ITM-0002', type: 'problem', title: 'Connector drops link after sleep mode',
    customer_id: 'CUS-0002', product_id: 'PRD-0001', component: 'Connector',
    symptoms: 'Connector fails to open after the machine wakes from sleep.',
    tags: ['connector', 'network'], category: 'irritating', status: 'investigating',
    source: 'phone',
  },
  {
    id: 'ITM-0003', type: 'problem', title: 'Report totals differ between CSV exports',
    customer_id: 'CUS-0003', product_id: 'PRD-0002', component: 'CSV Export',
    symptoms: 'Two exports of the same period show different totals.',
    tags: ['csv'], category: 'improvement', status: 'solution-found',
    solution_summary: 'Include open issues in the totals by default.',
    fix_kind: 'engineering-fix', source: 'email',
  },
  {
    id: 'ITM-0004', type: 'problem', title: 'Activation key rejected on second machine',
    customer_id: 'CUS-0003', product_id: 'PRD-0001',
    symptoms: 'Same key accepted on first machine, rejected on second.',
    tags: ['activation', 'installer'], category: 'irritating', status: 'resolved',
    solution_summary: 'Key is per-seat; second seat needs its own key.',
    fix_kind: 'better-documentation', source: 'phone',
  },
  {
    id: 'ITM-0005', type: 'wish', title: 'Request: export queue view to PDF',
    customer_id: 'CUS-0004', product_id: 'PRD-0004',
    symptoms: 'Customer wants a printable queue for weekly review meetings.',
    tags: ['performance'], category: 'nice-if', status: 'new', source: 'meeting',
  },
];

// Status history mirrors each item's current state (append-only ledger).
const HISTORY = [
  { item_id: 'ITM-0001', from: null, to: 'new' },
  { item_id: 'ITM-0001', from: 'new', to: 'investigating' },
  { item_id: 'ITM-0002', from: null, to: 'new' },
  { item_id: 'ITM-0002', from: 'new', to: 'investigating' },
  { item_id: 'ITM-0003', from: null, to: 'new' },
  { item_id: 'ITM-0003', from: 'new', to: 'investigating' },
  { item_id: 'ITM-0003', from: 'investigating', to: 'solution-found' },
  { item_id: 'ITM-0004', from: null, to: 'new' },
  { item_id: 'ITM-0004', from: 'new', to: 'investigating' },
  { item_id: 'ITM-0004', from: 'investigating', to: 'solution-found' },
  { item_id: 'ITM-0004', from: 'solution-found', to: 'resolved' },
  { item_id: 'ITM-0005', from: null, to: 'new' },
];

function seed(db) {
  const count = db.prepare('SELECT count(*) c FROM customers').get().c;
  if (count > 0) return false;

  db.transaction(() => {
    const insSetting = db.prepare('INSERT INTO settings (key, value) VALUES (?, ?)');
    for (const [key, value] of Object.entries(VOCABULARIES)) {
      insSetting.run(key, JSON.stringify(value));
    }

    const insCustomer = db.prepare(
      'INSERT INTO customers (id, name, cohort, active, created_at) VALUES (?, ?, ?, 1, ?)'
    );
    for (const c of CUSTOMERS) insCustomer.run(c.id, c.name, c.cohort, NOW);

    const insContact = db.prepare(
      'INSERT INTO contacts (customer_id, name, email) VALUES (?, ?, ?)'
    );
    for (const c of CONTACTS) insContact.run(c.customer_id, c.name, c.email);

    const insProduct = db.prepare(
      'INSERT INTO products (id, name, components, active) VALUES (?, ?, ?, 1)'
    );
    for (const p of PRODUCTS) {
      insProduct.run(p.id, p.name, p.components ? JSON.stringify(p.components) : null);
    }

    const insItem = db.prepare(`
      INSERT INTO items (
        id, type, title, customer_id, product_id, component, symptoms,
        details, tags, category, status, solution_summary, solution_text,
        fix_kind, source, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const i of ITEMS) {
      insItem.run(
        i.id, i.type, i.title, i.customer_id, i.product_id,
        i.component ?? null, i.symptoms, i.details ?? null,
        i.tags ? JSON.stringify(i.tags) : null,
        i.category ?? null, i.status, i.solution_summary ?? null,
        i.solution_text ?? null, i.fix_kind ?? null, i.source ?? null,
        NOW, NOW
      );
    }

    const insHistory = db.prepare(
      'INSERT INTO status_history (item_id, from_status, to_status, by, at) VALUES (?, ?, ?, ?, ?)'
    );
    for (const h of HISTORY) insHistory.run(h.item_id, h.from, h.to, 'jeff', NOW);
  })();

  return true;
}

module.exports = { seed };
