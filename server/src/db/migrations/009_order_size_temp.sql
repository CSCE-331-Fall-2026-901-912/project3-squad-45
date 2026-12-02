-- Drink size and temperature on each order line, plus a coffee milk tea for the menu.
ALTER TABLE order_items ADD COLUMN IF NOT EXISTS size VARCHAR(20) NOT NULL DEFAULT 'Regular';
ALTER TABLE order_items ADD COLUMN IF NOT EXISTS temperature VARCHAR(10) NOT NULL DEFAULT 'Cold';

INSERT INTO products (product_id, name, price, popularity, category, is_available, description, tags)
SELECT nextval('products_product_id_seq'), 'Coffee Milk Tea', 6.25, 5, 'Milk Tea', TRUE,
       'Bold coffee and silky black tea shaken with creamy milk. Our caffeinated mash-up.',
       '{creamy,balanced,caffeine}'
 WHERE NOT EXISTS (SELECT 1 FROM products WHERE name = 'Coffee Milk Tea');

-- Same recipe as Classic Milk Tea until a coffee inventory item exists.
INSERT INTO product_ingredients (product_id, item_id, quantity_used)
SELECT c.product_id, pi.item_id, pi.quantity_used
  FROM products c
  JOIN products base ON base.name = 'Classic Milk Tea'
  JOIN product_ingredients pi ON pi.product_id = base.product_id
 WHERE c.name = 'Coffee Milk Tea'
   AND NOT EXISTS (SELECT 1 FROM product_ingredients x WHERE x.product_id = c.product_id);
