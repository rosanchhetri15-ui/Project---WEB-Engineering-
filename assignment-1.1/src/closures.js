/**
 * Closure demos for Part D.
 *
 * A closure is a function that keeps a reference to the lexical scope where it
 * was created, even after that scope has returned. That is what makes `count`
 * genuinely private below: nothing outside `makeCounter` can read or write it
 * except through the returned methods.
 */

/**
 * Create an independent counter.
 *
 * @param {number} [start]
 * @returns {{ inc: () => number, dec: () => number, readonly value: number }}
 */
export function makeCounter(start = 0) {
  let count = start; // private via closure

  return {
    inc: () => ++count,
    dec: () => --count,
    get value() {
      return count;
    },
  };
}

/**
 * Cache the result of a single-argument pure function.
 *
 * @template A, R
 * @param {(arg: A) => R} fn
 * @returns {(arg: A) => R}
 */
export function memoize(fn) {
  if (typeof fn !== 'function') {
    throw new TypeError('memoize expects a function');
  }

  const cache = new Map();

  return (arg) => {
    if (cache.has(arg)) return cache.get(arg);
    const value = fn(arg);
    cache.set(arg, value);
    return value;
  };
}
