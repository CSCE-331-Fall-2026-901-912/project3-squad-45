-- Ice cream topping stock, a Food category with popcorn chicken, and bottled water.
INSERT INTO inventory (item_id, name, vendor, quantity_on_hand, unit, purchase_cost, reorder_level, fill_amount)
SELECT (SELECT COALESCE(MAX(item_id), 0) + 1 FROM inventory), 'Ice Cream', 'Local Dairy', 200, 'oz', 0.10, 40, 200
 WHERE NOT EXISTS (SELECT 1 FROM inventory WHERE name = 'Ice Cream');

INSERT INTO products (product_id, name, price, popularity, category, is_available, description, tags)
SELECT nextval('products_product_id_seq'), 'Popcorn Chicken', 6.50, 5, 'Food', TRUE,
       'Crispy, bite-sized chicken tossed in our house seasoning. The perfect boba sidekick.', '{savory}'
 WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Popcorn Chicken');

INSERT INTO products (product_id, name, price, popularity, category, is_available, description, tags)
SELECT nextval('products_product_id_seq'), 'Water', 1.50, 5, 'Specialty', TRUE,
       'Cold, plain bottled water.', '{classic,caffeine-free}'
 WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Water');
