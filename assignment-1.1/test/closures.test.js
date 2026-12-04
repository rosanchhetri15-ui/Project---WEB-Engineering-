import { test } from 'node:test';
import assert from 'node:assert/strict';

import { makeCounter, memoize } from '../src/closures.js';

test('makeCounter starts at zero by default and accepts a start value', () => {
  assert.equal(makeCounter().value, 0);
  assert.equal(makeCounter(10).value, 10);
});

test('makeCounter inc/dec keep private state', () => {
  const counter = makeCounter(3);

  assert.equal(counter.inc(), 4);
  assert.equal(counter.inc(), 5);
  assert.equal(counter.dec(), 4);
  assert.equal(counter.value, 4);
});

test('makeCounter instances are independent', () => {
  const a = makeCounter();
  const b = makeCounter();

  a.inc();
  a.inc();

  assert.equal(a.value, 2);
  assert.equal(b.value, 0);
});

test('memoize only calls the function once per argument', () => {
  let calls = 0;
  const double = memoize((n) => {
    calls++;
    return n * 2;
  });

  assert.equal(double(4), 8);
  assert.equal(double(4), 8);
  assert.equal(calls, 1);

  assert.equal(double(5), 10);
  assert.equal(calls, 2);
});

test('memoize uses Map key identity for object arguments', () => {
  let calls = 0;
  const lengthOf = memoize((value) => {
    calls++;
    return value.length;
  });
  const key = [1, 2, 3];

  assert.equal(lengthOf(key), 3);
  assert.equal(lengthOf(key), 3);
  assert.equal(calls, 1);
});
