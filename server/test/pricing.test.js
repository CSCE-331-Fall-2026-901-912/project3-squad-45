import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ORDERING } from '../src/config.js';
import { orderTotal, unitPrice, validateOrderItems } from '../src/utils/pricing.js';

test('unitPrice adds the topping surcharge per topping', () => {
  assert.equal(unitPrice(5.5, 0), 5.5);
  assert.equal(unitPrice(5.5, 2), 5.5 + 2 * ORDERING.TOPPING_PRICE);
});

test('orderTotal sums quantity times unit price without float drift', () => {
  assert.equal(orderTotal([{ unitPrice: 5.95, quantity: 3 }, { unitPrice: 0.1, quantity: 2 }]), 18.05);
});

test('validateOrderItems fills defaults for optional fields', () => {
  const [item] = validateOrderItems([{ productId: 1, quantity: 2 }]);
  assert.deepEqual(item, {
    productId: 1,
    quantity: 2,
    toppings: [],
    iceLevel: ORDERING.DEFAULT_ICE_LEVEL,
    sugarLevel: ORDERING.DEFAULT_SUGAR_LEVEL,
    size: ORDERING.DEFAULT_SIZE,
    temperature: ORDERING.DEFAULT_TEMPERATURE,
  });
});

test('unitPrice adds the size upcharge', () => {
  assert.equal(unitPrice(5.5, 1, 'Large'), 5.5 + 0.75 + ORDERING.TOPPING_PRICE);
  assert.equal(unitPrice(5.5, 0, 'Regular'), 5.5);
});

test('hot drinks are forced to no ice and bad sizes are rejected', () => {
  const [item] = validateOrderItems([{ productId: 1, quantity: 1, temperature: 'Hot', iceLevel: 'Extra' }]);
  assert.equal(item.iceLevel, 'None');
  assert.throws(() => validateOrderItems([{ productId: 1, quantity: 1, size: 'Huge' }]), /Invalid order/);
  assert.throws(() => validateOrderItems([{ productId: 1, quantity: 1, temperature: 'Lava' }]));
});

test('extra sugar level is accepted', () => {
  const [item] = validateOrderItems([{ productId: 1, quantity: 1, sugarLevel: 1.25 }]);
  assert.equal(item.sugarLevel, 1.25);
});

test('validateOrderItems rejects empty orders and bad customizations', () => {
  assert.throws(() => validateOrderItems([]), /no items/);
  assert.throws(() => validateOrderItems([{ productId: 1, quantity: 0 }]));
  assert.throws(() => validateOrderItems([{ productId: 1, quantity: 1, toppings: ['Gold Leaf'] }]));
  assert.throws(() => validateOrderItems([{ productId: 1, quantity: 1, iceLevel: 'Lots' }]));
  assert.throws(() => validateOrderItems([{ productId: 1, quantity: 1, sugarLevel: 0.42 }]));
});
