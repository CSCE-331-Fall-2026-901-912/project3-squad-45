import assert from 'node:assert/strict';
import { test } from 'node:test';
import { defaultLine } from './defaultLine.js';

test('defaultLine uses the menu price and default ice and sweetness', () => {
  const line = defaultLine(
    { productId: 4, name: 'Matcha Milk Tea', price: 6.5 },
    { defaultIceLevel: 'Regular', defaultSugarLevel: 0.5, defaultSize: 'Regular', defaultTemperature: 'Cold' },
  );
  assert.deepEqual(line, {
    productId: 4, name: 'Matcha Milk Tea', toppings: [], iceLevel: 'Regular', sugarLevel: 0.5, size: 'Regular', temperature: 'Cold', quantity: 1, unitPrice: 6.5,
    plain: false, noIce: false,
  });
});

test('defaultLine flags plain items and slush so their options stay hidden', () => {
  const options = {
    defaultIceLevel: 'Regular', defaultSugarLevel: 0.5,
    noCustomizationCategories: ['Food'], noCustomizationProducts: ['Water'], noIceCategories: ['Slush'],
  };
  assert.equal(defaultLine({ productId: 1, name: 'Water', category: 'Specialty', price: 1.5 }, options).plain, true);
  assert.equal(defaultLine({ productId: 2, name: 'Popcorn Chicken', category: 'Food', price: 6.5 }, options).plain, true);
  const slush = defaultLine({ productId: 3, name: 'Mango Slush', category: 'Slush', price: 6 }, options);
  assert.deepEqual([slush.plain, slush.noIce], [false, true]);
});
