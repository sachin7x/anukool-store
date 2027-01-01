import { Router } from 'express';
import { z } from 'zod';
import { pool } from '../lib/db.js';
import { requireAdmin } from '../middleware/security.js';
import { normalizeCode } from '../lib/coupons.js';

const router = Router();
router.use(requireAdmin);

const createSchema = z.object({
  code: z.string().trim().min(3).max(40),
  discountType: z.enum(['percent', 'fixed']),
  discountValue: z.number().int().positive().max(100000000),
  minSubtotal: z.number().min(0).max(5000000).optional().default(0), // rupees
  maxUses: z.number().int().positive().max(1000000).nullable().optional(),
  expiresAt: z.string().datetime({ offset: true }).nullable().optional(),
});

function safeCoupon(row) {
  return {
    id: row.id,
    code: row.code,
    discountType: row.discount_type,
    // percent: 1-100; fixed: rupees (DB stores paise)
    discountValue: row.discount_type === 'percent' ? row.discount_value : row.discount_value / 100,
    minSubtotal: row.min_subtotal_paise / 100,
    maxUses: row.max_uses,
    usedCount: row.used_count,
    active: row.active,
    expiresAt: row.expires_at,
    createdAt: row.created_at,
  };
}

router.get('/', async (req, res, next) => {
  try {
    const { rows } = await pool.query('SELECT * FROM coupons ORDER BY created_at DESC LIMIT 500');
    res.json({ coupons: rows.map(safeCoupon) });
  } catch (e) { next(e); }
});

router.post('/', async (req, res, next) => {
  const parsed = createSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid coupon.', details: parsed.error.flatten() });
  const d = parsed.data;
  if (d.discountType === 'percent' && d.discountValue > 100) {
    return res.status(400).json({ error: 'Percent discount cannot exceed 100.' });
  }
  try {
    const { rows } = await pool.query(
      `INSERT INTO coupons(code,discount_type,discount_value,min_subtotal_paise,max_uses,expires_at)
       VALUES($1,$2,$3,$4,$5,$6) RETURNING *`,
      [normalizeCode(d.code), d.discountType, d.discountType === 'percent' ? d.discountValue : Math.round(d.discountValue * 100), Math.round(d.minSubtotal * 100), d.maxUses ?? null, d.expiresAt || null],
    );
    res.status(201).json({ coupon: safeCoupon(rows[0]) });
  } catch (e) {
    if (e.code === '23505') return res.status(409).json({ error: 'A coupon with this code already exists.' });
    next(e);
  }
});

const patchSchema = z.object({
  active: z.boolean().optional(),
  maxUses: z.number().int().positive().max(1000000).nullable().optional(),
  expiresAt: z.string().datetime({ offset: true }).nullable().optional(),
});

router.patch('/:id', async (req, res, next) => {
  const parsed = patchSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid coupon update.' });
  const sets = [];
  const vals = [req.params.id];
  if (parsed.data.active !== undefined) { vals.push(parsed.data.active); sets.push(`active=$${vals.length}`); }
  if (parsed.data.maxUses !== undefined) { vals.push(parsed.data.maxUses); sets.push(`max_uses=$${vals.length}`); }
  if (parsed.data.expiresAt !== undefined) { vals.push(parsed.data.expiresAt); sets.push(`expires_at=$${vals.length}`); }
  if (!sets.length) return res.status(400).json({ error: 'Nothing to update.' });
  sets.push('updated_at=NOW()');
  try {
    const { rows } = await pool.query(`UPDATE coupons SET ${sets.join(',')} WHERE id=$1 RETURNING *`, vals);
    if (!rows[0]) return res.status(404).json({ error: 'Coupon not found.' });
    res.json({ coupon: safeCoupon(rows[0]) });
  } catch (e) { next(e); }
});

export default router;
