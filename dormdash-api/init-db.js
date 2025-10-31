const fs = require('fs');
const Database = require('better-sqlite3');

// Create a new local database file
const db = new Database('dormdash.db');

// Run schema
const schema = fs.readFileSync('./schema.sql', 'utf8');
db.exec(schema);

// Run seeds
if (fs.existsSync('./seed.sql')) {
  const seed = fs.readFileSync('./seed.sql', 'utf8');
  db.exec(seed);
}

console.log('✅ Simple DormDash DB created: dormdash.db');
