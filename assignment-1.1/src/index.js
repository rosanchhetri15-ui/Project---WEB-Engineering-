/**
 * Entry point for the lab. Run with `npm start`.
 *
 * Demonstrates:
 *  - ESM top-level await
 *  - CJS interop through `createRequire`
 *  - retry / withTimeout / pool
 *  - closures and a private-field class
 */
import { createRequire } from 'node:module';

import { sleep, retry, withTimeout, pool } from './async-utils.js';
import { makeCounter, memoize } from './closures.js';
import { TaskQueue } from './task-queue.js';

// --- CJS interop -----------------------------------------------------------
// In ESM there is no `require`, so we build one relative to this module.
const require = createRequire(import.meta.url);
const { add } = require('./legacy.cjs');

console.log('start');
await sleep(100); // top-level await works in ESM
console.log('done after 100ms');
console.log(`CJS interop: add(2, 3) = ${add(2, 3)}`);

// --- retry with exponential backoff ---------------------------------------
let attempts = 0;
const retryResult = await retry(
  async (attempt) => {
    attempts++;
    if (attempt < 2) throw new Error(`flaky attempt ${attempt + 1}`);
    return `succeeded on attempt ${attempt + 1}`;
  },
  { retries: 3, delayMs: 10 },
);
console.log(`retry: ${retryResult} (function calls: ${attempts})`);

// --- withTimeout -----------------------------------------------------------
try {
  await withTimeout(sleep(200), 20);
} catch (error) {
  console.log(`withTimeout: ${error.message}`);
}

// --- bounded-concurrency pool ---------------------------------------------
const pooled = await pool(
  [1, 2, 3, 4].map((n) => async () => {
    await sleep(10);
    return n * 10;
  }),
  2,
);
console.log(`pool results: [${pooled.join(', ')}]`);

// --- closures --------------------------------------------------------------
const counter = makeCounter(5);
counter.inc();
counter.inc();
counter.dec();
console.log(`counter value: ${counter.value}`);

const square = memoize((n) => n * n);
console.log(`memoized square: ${square(9)}, ${square(9)} (fn called once)`);

// --- private-field class ---------------------------------------------------
const queue = new TaskQueue('demo');
queue.push(async () => 'a').push(async () => 'b');
console.log(`queue results: [${(await queue.runAll()).join(', ')}], size: ${queue.size}`);
