const Database = require('better-sqlite3');
const db = new Database('dormdash.db');

// Query listings
const listings = db.prepare(`
  SELECT l.title, l.description, c.name AS category, l.price_cents
  FROM listings l
  JOIN categories c ON c.id = l.category_id
`).all();

console.log("📦 Current Listings:");
console.table(listings);
