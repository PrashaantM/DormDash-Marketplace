const express = require("express");
const cors = require("cors");
const Database = require("better-sqlite3");

const db = new Database("dormdash.db");
const app = express();

app.use(cors());
app.use(express.json());

// Health check
app.get("/api/health", (_req, res) => res.json({ ok: true }));

// ---- Categories ----
app.get("/api/categories", (_req, res) => {
  const rows = db.prepare(`SELECT id, name, slug FROM categories ORDER BY name ASC`).all();
  res.json(rows);
});

// ---- Listings ----
// List active listings with simple text search + basic pagination
app.get("/api/listings", (req, res) => {
  const q = (req.query.q || "").toLowerCase().trim();
  const page = Math.max(parseInt(req.query.page || "1", 10), 1);
  const pageSize = Math.min(Math.max(parseInt(req.query.pageSize || "20", 10), 1), 50);
  const offset = (page - 1) * pageSize;

  let where = `WHERE l.status='active'`;
  const params = {};

  if (q) {
    where += ` AND (LOWER(l.title) LIKE '%' || @q || '%' OR LOWER(l.description) LIKE '%' || @q || '%')`;
    params.q = q;
  }

  const items = db
    .prepare(
      `
      SELECT l.id, l.title, l.description, l.price_cents, l.status,
             c.name AS category, l.created_at, l.updated_at
      FROM listings l
      JOIN categories c ON c.id = l.category_id
      ${where}
      ORDER BY l.created_at DESC
      LIMIT @limit OFFSET @offset
    `
    )
    .all({ ...params, limit: pageSize, offset });

  const total = db
    .prepare(`SELECT COUNT(*) as n FROM listings l JOIN categories c ON c.id=l.category_id ${where}`)
    .get(params).n;

  res.json({
    items,
    page,
    pageSize,
    total,
    hasMore: offset + items.length < total,
  });
});

// Get a single listing
app.get("/api/listings/:id", (req, res) => {
  const row = db
    .prepare(
      `
      SELECT l.id, l.title, l.description, l.price_cents, l.status,
             c.name AS category, l.category_id, l.created_at, l.updated_at
      FROM listings l
      JOIN categories c ON c.id = l.category_id
      WHERE l.id = @id
    `
    )
    .get({ id: String(req.params.id) });

  if (!row || row.status === "removed") return res.status(404).json({ error: "Not found" });
  res.json(row);
});

// Create a listing (super simple, no auth yet)
app.post("/api/listings", (req, res) => {
  const { id, seller_id, title, description, category_id, price_cents } = req.body || {};

  // minimal validation
  if (!id || !seller_id || !title || !category_id || !price_cents) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    db.prepare(
      `
      INSERT INTO listings (id, seller_id, title, description, category_id, price_cents, status)
      VALUES (@id, @seller_id, @title, @description, @category_id, @price_cents, 'active')
    `
    ).run({ id, seller_id, title, description: description || "", category_id, price_cents });

    const created = db
      .prepare(
        `SELECT l.id, l.title, l.description, l.price_cents, l.status, c.name AS category
         FROM listings l JOIN categories c ON c.id=l.category_id WHERE l.id=@id`
      )
      .get({ id });

    res.status(201).json(created);
  } catch (e) {
    if (String(e).includes("UNIQUE")) {
      return res.status(409).json({ error: "Listing id already exists" });
    }
    console.error(e);
    res.status(500).json({ error: "Server error" });
  }
});

// Soft-delete (remove) a listing
app.delete("/api/listings/:id", (req, res) => {
  const info = db
    .prepare(`UPDATE listings SET status='removed', updated_at=datetime('now') WHERE id=@id`)
    .run({ id: String(req.params.id) });
  if (info.changes === 0) return res.status(404).json({ error: "Not found" });
  res.json({ ok: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));
