import test from 'node:test';
import assert from 'node:assert/strict';
import { getCatalogCategories } from '../src/utils/catalogCategories.js';

test('includes All and unique categories from the current catalogue', () => {
  assert.deepEqual(
    getCatalogCategories([
      { category: 'T-Shirts' },
      { category: 'Jeans' },
      { category: 'T-Shirts' },
      { category: ' Footwear ' },
    ]),
    ['All', 'Footwear', 'Jeans', 'T-Shirts'],
  );
});

test('ignores missing and blank category values', () => {
  assert.deepEqual(
    getCatalogCategories([{ category: null }, {}, { category: '  ' }]),
    ['All'],
  );
});
