import { Router } from 'express';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_PATH = path.join(__dirname, '../data/watches.json');

let cache = null;

async function loadWatches() {
  if (cache) return cache;
  const raw = await readFile(DATA_PATH, 'utf-8');
  cache = JSON.parse(raw);
  return cache;
}

const router = Router();

router.get('/products', async (req, res, next) => {
  try {
    const watches = await loadWatches();
    const { category, brand, minPrice, maxPrice, movement } = req.query;

    let result = watches;
    if (category) {
      result = result.filter((w) => w.category === category);
    }
    if (brand) {
      result = result.filter((w) => w.brand === brand);
    }
    if (movement) {
      result = result.filter((w) => w.movement === movement);
    }
    if (minPrice) {
      result = result.filter((w) => w.price >= Number(minPrice));
    }
    if (maxPrice) {
      result = result.filter((w) => w.price <= Number(maxPrice));
    }

    res.json(result);
  } catch (err) {
    next(err);
  }
});

router.get('/products/:id', async (req, res, next) => {
  try {
    const watches = await loadWatches();
    const watch = watches.find((w) => w.id === req.params.id);
    if (!watch) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(watch);
  } catch (err) {
    next(err);
  }
});

router.get('/categories', async (req, res, next) => {
  try {
    const watches = await loadWatches();
    const categories = [...new Set(watches.map((w) => w.category))];
    res.json(categories);
  } catch (err) {
    next(err);
  }
});

export default router;
