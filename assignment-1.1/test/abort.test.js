import { test } from 'node:test';
import assert from 'node:assert/strict';

import { retry, withTimeout, sleep } from '../src/async-utils.js';

// ---------------------------------------------------------------------------
// Bonus: AbortSignal support
// ---------------------------------------------------------------------------

test('withTimeout can be cancelled with an AbortSignal', async () => {
  const controller = new AbortController();
  const pending = withTimeout(sleep(1_000), 5_000, { signal: controller.signal });

  setTimeout(() => controller.abort(new Error('cancelled by caller')), 10);

  await assert.rejects(pending, /cancelled by caller/);
});

test('withTimeout rejects immediately when the signal is already aborted', async () => {
  const controller = new AbortController();
  controller.abort();

  await assert.rejects(withTimeout(sleep(1_000), 5_000, { signal: controller.signal }), {
    name: 'AbortError',
  });
});

test('retry stops during backoff when the signal aborts', async () => {
  const controller = new AbortController();
  let calls = 0;

  const pending = retry(
    async () => {
      calls++;
      throw new Error('always fails');
    },
    { retries: 5, delayMs: 50, signal: controller.signal },
  );

  setTimeout(() => controller.abort(), 20);

  await assert.rejects(pending, { name: 'AbortError' });
  assert.equal(calls, 1, 'retry should not start another attempt after abort');
});

test('retry passes the signal to the task so in-flight work can be cancelled', async () => {
  const controller = new AbortController();
  const seenSignals = [];

  const pending = retry(
    async (_attempt, signal) => {
      seenSignals.push(signal);
      await sleep(1_000, { signal });
    },
    { retries: 0, signal: controller.signal },
  );

  setTimeout(() => controller.abort(), 10);

  await assert.rejects(pending, { name: 'AbortError' });
  assert.equal(seenSignals.length, 1);
  assert.equal(seenSignals[0], controller.signal);
});

test('retry rejects an already-aborted signal without calling the task', async () => {
  const controller = new AbortController();
  controller.abort();
  let calls = 0;

  await assert.rejects(
    retry(
      async () => {
        calls++;
      },
      { retries: 3, signal: controller.signal },
    ),
    { name: 'AbortError' },
  );

  assert.equal(calls, 0);
});

test('sleep can be cancelled with an AbortSignal', async () => {
  const controller = new AbortController();
  const pending = sleep(1_000, { signal: controller.signal });

  setTimeout(() => controller.abort(), 10);

  await assert.rejects(pending, { name: 'AbortError' });
});
