/**
 * Async utilities for ITEX320 Assignment 1.1.
 *
 * Every helper is plain ESM, has no dependencies, and works on Node.js 22+.
 * `sleep`, `retry` and `withTimeout` optionally accept an AbortSignal
 * (bonus requirement) so callers can cancel in-flight work.
 */

const ABORT_MESSAGE = 'The operation was aborted';

/**
 * Build an AbortError-compatible reason. Node's AbortController already sets
 * `signal.reason` to a DOMException with name "AbortError"; fall back to a new
 * DOMException for signals created without a reason.
 */
function abortReason(signal) {
  return signal?.reason ?? new DOMException(ABORT_MESSAGE, 'AbortError');
}

/** Throw synchronously if the signal has already been aborted. */
export function throwIfAborted(signal) {
  if (signal?.aborted) throw abortReason(signal);
}

/**
 * Resolve after `ms` milliseconds.
 *
 * @param {number} ms
 * @param {{ signal?: AbortSignal }} [options]
 * @returns {Promise<void>}
 */
export const sleep = (ms, { signal } = {}) =>
  new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(abortReason(signal));
      return;
    }

    let timer;

    const onAbort = () => {
      clearTimeout(timer);
      reject(abortReason(signal));
    };

    timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);

    signal?.addEventListener('abort', onAbort, { once: true });
  });

/**
 * Retry an async function with exponential backoff.
 *
 * The first call is attempt 0. After a failure, the delay is
 * `delayMs * 2 ** attempt`, i.e. delayMs, 2*delayMs, 4*delayMs, ...
 *
 * @param {(attempt: number, signal?: AbortSignal) => Promise<any>} fn
 * @param {{ retries?: number, delayMs?: number, signal?: AbortSignal,
 *           onRetry?: (error: unknown, nextAttempt: number, waitMs: number) => void }} [options]
 * @returns {Promise<any>}
 */
export async function retry(fn, { retries = 3, delayMs = 100, signal, onRetry } = {}) {
  if (typeof fn !== 'function') {
    throw new TypeError('retry expects a function');
  }
  if (!Number.isInteger(retries) || retries < 0) {
    throw new RangeError('retries must be a non-negative integer');
  }

  let lastError;

  for (let attempt = 0; attempt <= retries; attempt++) {
    throwIfAborted(signal);

    try {
      return await fn(attempt, signal);
    } catch (error) {
      // Cancellation always wins over retrying.
      if (signal?.aborted) throw abortReason(signal);
      if (error?.name === 'AbortError') throw error;

      lastError = error;

      if (attempt < retries) {
        const waitMs = delayMs * 2 ** attempt;
        onRetry?.(error, attempt + 1, waitMs);
        await sleep(waitMs, { signal });
      }
    }
  }

  throw lastError;
}

/**
 * Reject if `promise` does not settle within `ms` milliseconds.
 *
 * The timer is always cleared, and an optional AbortSignal cancels the race
 * early (bonus requirement).
 *
 * @template T
 * @param {Promise<T>} promise
 * @param {number} ms
 * @param {{ signal?: AbortSignal }} [options]
 * @returns {Promise<T>}
 */
export function withTimeout(promise, ms, { signal } = {}) {
  let timer;
  let onAbort;

  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(`Timed out after ${ms}ms`)), ms);
  });

  const racers = [promise, timeout];

  if (signal) {
    racers.push(
      new Promise((_, reject) => {
        if (signal.aborted) {
          reject(abortReason(signal));
          return;
        }
        onAbort = () => reject(abortReason(signal));
        signal.addEventListener('abort', onAbort, { once: true });
      }),
    );
  }

  return Promise.race(racers).finally(() => {
    clearTimeout(timer);
    if (onAbort) signal.removeEventListener('abort', onAbort);
  });
}

/**
 * Run async task factories with at most `limit` in flight, preserving the
 * input order in the returned results array.
 *
 * @template T
 * @param {Array<() => Promise<T>>} tasks
 * @param {number} [limit]
 * @returns {Promise<T[]>}
 */
export async function pool(tasks, limit = 2) {
  if (!Array.isArray(tasks)) {
    throw new TypeError('pool expects an array of task functions');
  }
  if (!Number.isInteger(limit) || limit < 1) {
    throw new RangeError('limit must be a positive integer');
  }

  const results = new Array(tasks.length);
  let next = 0;

  async function worker() {
    while (true) {
      const index = next++;
      if (index >= tasks.length) return;
      results[index] = await tasks[index]();
    }
  }

  const workerCount = Math.min(limit, tasks.length);
  await Promise.all(Array.from({ length: workerCount }, () => worker()));

  return results;
}
