import { test } from 'node:test';
import assert from 'node:assert/strict';

import { retry, withTimeout, pool, sleep } from '../src/async-utils.js';

test('sleep resolves after at least the requested delay', async () => {
  const start = Date.now();
  await sleep(20);
  assert.ok(Date.now() - start >= 15, 'sleep returned too early');
});

test('retry succeeds after failures', async () => {
  let calls = 0;
  const result = await retry(
    async () => {
      if (++calls < 3) throw new Error('flaky');
      return 'ok';
    },
    { retries: 3, delayMs: 5 },
  );
  assert.equal(result, 'ok');
  assert.equal(calls, 3);
});

test('retry throws the last error after exhausting retries', async () => {
  let calls = 0;
  await assert.rejects(
    retry(
      async () => {
        calls++;
        throw new Error(`boom ${calls}`);
      },
      { retries: 2, delayMs: 1 },
    ),
    /boom 3/,
  );
  assert.equal(calls, 3);
});

test('retry uses exponential backoff delays', async () => {
  const waits = [];
  let calls = 0;

  await assert.rejects(
    retry(
      async () => {
        calls++;
        throw new Error('nope');
      },
      {
        retries: 3,
        delayMs: 10,
        onRetry: (_error, _nextAttempt, waitMs) => waits.push(waitMs),
      },
    ),
  );

  assert.equal(calls, 4);
  assert.deepEqual(waits, [10, 20, 40]);
});

test('withTimeout rejects slow work', async () => {
  await assert.rejects(withTimeout(sleep(200), 20), /Timed out/);
});

test('withTimeout resolves fast work', async () => {
  const result = await withTimeout(sleep(5).then(() => 'done'), 100);
  assert.equal(result, 'done');
});

test('pool preserves order', async () => {
  const out = await pool(
    [1, 2, 3].map((n) => async () => {
      await sleep(10);
      return n;
    }),
    2,
  );
  assert.deepEqual(out, [1, 2, 3]);
});

test('pool never exceeds the concurrency limit', async () => {
  let inFlight = 0;
  let peak = 0;

  const tasks = Array.from({ length: 6 }, (_, i) => async () => {
    inFlight++;
    peak = Math.max(peak, inFlight);
    await sleep(5);
    inFlight--;
    return i;
  });

  const results = await pool(tasks, 2);
  assert.deepEqual(results, [0, 1, 2, 3, 4, 5]);
  assert.ok(peak <= 2, `peak concurrency was ${peak}`);
});

test('pool handles an empty task list', async () => {
  assert.deepEqual(await pool([], 2), []);
});
