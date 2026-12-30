// Boundary validation schemas (Zod).
// Every payload crossing the IPC bridge and every row written to the
// database is validated here first. Field rules mirror
// docs/database/schema.md; lifecycle guards mirror docs/workflow.md.
// Vocabulary sets are the seeded defaults from `settings`; the service
// layer may re-check against live vocabularies.

const { z } = require('zod');

// --- ID and vocabulary constants -------------------------------------------

const ID_PATTERNS = {
  customer: /^CUS-\d{4}$/,
  product: /^PRD-\d{4}$/,
  item: /^ITM-\d{4}$/,
};

const ITEM_TYPES = ['problem', 'wish', 'question', 'feedback'];
const STATUSES = ['new', 'investigating', 'solution-found', 'resolved', 'closed'];
const CATEGORIES = ['critical', 'irritating', 'improvement', 'nice-if', 'off-topic', 'other'];
const FIX_KINDS = ['engineering-fix', 'published-workaround', 'better-documentation', 'other'];
const LINK_KINDS = ['related-to', 'duplicate-of'];
const SOURCES = ['email', 'phone', 'meeting', 'in-app', 'other'];
const COHORTS = ['beta', 'release', 'internal', 'other'];

const isoDate = z
  .string()
  .datetime({ offset: true })
  .or(z.string().datetime());

const tag = z
  .string()
  .min(1)
  .max(40)
  .regex(/^[a-z0-9-]+$/, 'tags are lower-case keywords');

// --- Entity schemas --------------------------------------------------------

const NewCustomer = z.object({
  name: z.string().min(1).max(200),
  cohort: z.enum(COHORTS).optional(),
  notes: z.string().max(2000).optional(),
});

const NewProduct = z.object({
  name: z.string().min(1).max(200),
  components: z.array(z.string().min(1).max(100)).max(50).optional(),
});

const NewItem = z.object({
  type: z.enum(ITEM_TYPES),
  title: z.string().min(1).max(300),
  customer_id: z.string().regex(ID_PATTERNS.customer),
  product_id: z.string().regex(ID_PATTERNS.product),
  contact_name: z.string().max(200).optional(),
  component: z.string().max(100).optional(),
  symptoms: z.string().min(1).max(5000),
  details: z.string().max(10000).optional(),
  tags: z.array(tag).max(20).optional(),
  category: z.enum(CATEGORIES).optional(),
  source: z.enum(SOURCES).optional(),
});

// Partial update: any subset of the editable fields.
const ItemUpdate = NewItem.partial();

// Lifecycle transition. Guards:
// - solution_summary required when moving to 'solution-found'
// - close_reason required when closing without resolving
//   (exceptional closure)
// - note may carry the reason where required
const StatusTransition = z
  .object({
    item_id: z.string().regex(ID_PATTERNS.item),
    to_status: z.enum(STATUSES),
    note: z.string().max(2000).optional(),
    solution_summary: z.string().max(500).optional(),
    solution_text: z.string().max(10000).optional(),
    fix_kind: z.enum(FIX_KINDS).optional(),
    close_reason: z.string().max(500).optional(),
  })
  .superRefine((v, ctx) => {
    if (v.to_status === 'solution-found' && !v.solution_summary?.trim()) {
      ctx.addIssue({
        code: 'custom',
        path: ['solution_summary'],
        message: 'solution summary is required for Solution Found',
      });
    }
    if (v.to_status === 'closed' && !v.close_reason?.trim()) {
      ctx.addIssue({
        code: 'custom',
        path: ['close_reason'],
        message: 'close reason is required on closure',
      });
    }
  });

// Settings writes are allowlisted per key: the bridge never accepts
// arbitrary key/value pairs (ADR-004). Extend the union as settings land.
const SettingWrite = z.object({
  key: z.literal('ui.theme'),
  value: z.enum(['light', 'dark', 'system']),
});

const ItemLink = z.object({
  item_id: z.string().regex(ID_PATTERNS.item),
  kind: z.enum(LINK_KINDS),
  target_id: z.string().regex(ID_PATTERNS.item),
});

const PriorityOverride = z.object({
  item_id: z.string().regex(ID_PATTERNS.item),
  band: z.number().int().min(1).max(4),
  reason: z.string().min(1).max(500),
});

module.exports = {
  ID_PATTERNS,
  ITEM_TYPES,
  STATUSES,
  CATEGORIES,
  FIX_KINDS,
  LINK_KINDS,
  SOURCES,
  COHORTS,
  isoDate,
  NewCustomer,
  NewProduct,
  SettingWrite,
  NewItem,
  ItemUpdate,
  StatusTransition,
  ItemLink,
  PriorityOverride,
};
