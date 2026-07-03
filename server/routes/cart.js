import { Router } from 'express';
import { randomUUID } from 'node:crypto';

const router = Router();

const carts = new Map();

router.get('/', (req, res) => {
  const sessionId = req.query.sessionId;
  if (!sessionId || !carts.has(sessionId)) {
    return res.json({ sessionId: sessionId || randomUUID(), items: [] });
  }
  res.json(carts.get(sessionId));
});

router.post('/', (req, res) => {
  const { sessionId, items } = req.body;
  const id = sessionId || randomUUID();
  const cart = { sessionId: id, items: items || [] };
  carts.set(id, cart);
  res.json(cart);
});

export default router;
