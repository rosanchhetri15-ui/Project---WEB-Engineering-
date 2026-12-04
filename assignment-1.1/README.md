# assignment-1.1 — ITEX320 Advanced JavaScript

Advanced JavaScript lab: **ES modules, CJS interop, closures, classes with
private fields, async utilities, and the Node.js event loop.**

> Course: ITEX 320 — Modern Frontend Engineering & Web Fundamentals
> Assignment: 1.1 — Advanced JavaScript (ES6+, event-loop lab)
> Runtime: Node.js 22+ (tested on Node v26.11.1)

---

## Quick start

No dependencies and no bundler are required.

```bash
npm test            # run the full node:test suite (25 tests)
npm start           # run the async / closure / class demo
npm run event-loop  # Part C: event-loop ordering lab
npm run starvation  # Part C: microtask starvation demo
```

`package.json` has `"type": "module"`, so every `.js` file is an ES module.
The one CommonJS file is `src/legacy.cjs`.

---

## Project structure

```
assignment-1.1/           # project name: js-fundamentals
├── package.json          # "type": "module", scripts, engines
├── .gitignore
├── README.md
├── NOTES.md              # predicted vs actual event-loop order + short answers
├── docs/
│   ├── test-output.txt
│   ├── event-loop-output.txt
│   └── terminal-results.png
├── src/
│   ├── async-utils.js    # sleep, retry, withTimeout, pool (+ AbortSignal)
│   ├── closures.js       # makeCounter, memoize
│   ├── task-queue.js     # TaskQueue with #private fields
│   ├── legacy.cjs        # CommonJS module used for interop
│   ├── index.js          # runnable demo (`npm start`)
│   ├── event-loop.js     # Part C ordering lab
│   └── starvation.js     # Part C microtask starvation
└── test/
    ├── async-utils.test.js
    ├── abort.test.js     # bonus AbortSignal tests
    ├── closures.test.js
    └── task-queue.test.js
```

---

## Part A — ESM + CJS interop

`src/index.js` uses ESM `import` throughout and builds a `require` for the CJS
twin with `createRequire(import.meta.url)`:

```js
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { add } = require('./legacy.cjs');
```

It also uses **top-level await** (`await sleep(100)`), which only works in ESM.

## Part B — Async utilities

| Utility | Behaviour |
| --- | --- |
| `sleep(ms, { signal })` | Promise-based delay, abortable |
| `retry(fn, { retries, delayMs, signal, onRetry })` | Retries with exponential backoff (`delayMs * 2 ** attempt`); stops on abort |
| `withTimeout(promise, ms, { signal })` | Rejects with `Timed out after Nms`; always clears its timer; abortable |
| `pool(tasks, limit)` | Runs task factories with at most `limit` in flight, preserving input order |

## Part C — Event-loop lab

`npm run event-loop` prints:

```
1 sync start
2 sync inside async fn (before first await)
2b sync end
4 microtask: promise.then
5 microtask: queueMicrotask
5b microtask: after await
3 nextTick
6 macrotask: setTimeout 0
7 macrotask: setImmediate
```

The last two lines can swap on different runs. See `NOTES.md` for the predicted
order, the actual order, and why `process.nextTick` lands after the promise
microtasks in an ES module (it is before them in CommonJS).

`npm run starvation` demonstrates that 100,000 queued microtasks delay a
zero-delay timer until they have all drained.

## Part D — Closures and classes

- `makeCounter(start)` keeps `count` private via a closure; `inc`, `dec` and a
  readonly `value` getter are returned.
- `memoize(fn)` caches a single-argument function in a `Map`.
- `TaskQueue` uses `#items` and `static #created` private fields, a static
  `created` getter, chainable `push`, `size`, and serial `runAll`.

---

## Test coverage

`npm test` runs four files with the built-in `node:test` runner:

```
ℹ tests 25
ℹ pass 25
ℹ fail 0
```

Covered: retry success/failure/backoff, timeout success/failure, pool ordering
and concurrency limit, empty pool, abort during retry/backoff/timeout, closure
privacy and memoization, queue ordering/draining/static counter.

The raw output is saved in [`docs/test-output.txt`](docs/test-output.txt).

---

## Marking checklist

| Criteria | Where |
| --- | --- |
| ESM setup + CJS interop (1) | `package.json`, `src/index.js`, `src/legacy.cjs` |
| Async utilities with tests (3) | `src/async-utils.js`, `test/async-utils.test.js` |
| Event-loop script + predicted vs actual (3) | `src/event-loop.js`, `src/starvation.js`, `NOTES.md` |
| Closures + private-field class, tested (2) | `src/closures.js`, `src/task-queue.js`, tests |
| Short answers (1) | `NOTES.md` |
| **Bonus:** AbortSignal support (+2) | `src/async-utils.js`, `test/abort.test.js` |

---

## Notes

- No third-party dependencies: `npm test` works on a clean checkout.
- `docs/terminal-results.png` is a rendering of the actual captured terminal
  output, kept for the Moodle submission.
- Tested with Node v26.11.1 on Windows 11.
