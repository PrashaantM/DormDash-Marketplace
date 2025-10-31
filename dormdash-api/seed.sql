INSERT OR IGNORE INTO categories(name, slug) VALUES
('Furniture','furniture'),
('Electronics','electronics'),
('Textbooks','textbooks'),
('Clothing','clothing'),
('Misc','misc');

INSERT OR IGNORE INTO users(id, email, password_hash)
VALUES ('u_admin_1', 'admin@local', 'demo');

INSERT OR IGNORE INTO user_roles(user_id, role)
VALUES
('u_admin_1', 'buyer'),
('u_admin_1', 'seller'),
('u_admin_1', 'admin');

INSERT OR IGNORE INTO listings(id, seller_id, title, description, category_id, price_cents)
VALUES (
  'l_1',
  'u_admin_1',
  'Sample Desk',
  'A sturdy desk in great condition',
  (SELECT id FROM categories WHERE name='Furniture'),
  4500
);
