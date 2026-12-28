import test from 'node:test';
import assert from 'node:assert/strict';
import { extractPalette } from '../src/colorize.js';

test('extractPalette returns the requested number of stable hex colors', () => {
  const pixels = new Uint8ClampedArray([
    255, 0, 0, 255, 250, 0, 0, 255,
    0, 0, 255, 255, 0, 10, 250, 255
  ]);
  const first = extractPalette(pixels, 2);
  assert.equal(first.length, 2);
  assert.deepEqual(first, extractPalette(pixels, 2));
  assert.ok(first.every((color) => /^#[\da-f]{6}$/i.test(color)));
});

test('extractPalette rejects fully transparent images', () => {
  assert.throws(() => extractPalette(new Uint8ClampedArray([20, 40, 60, 0]), 2), /no visible pixels/);
});
