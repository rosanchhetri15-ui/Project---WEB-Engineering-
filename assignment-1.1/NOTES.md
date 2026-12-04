# NOTES — Assignment 1.1 (Advanced JavaScript)

**Student:** Roshan Chhetri (`rosanchhetri15-ui`)
**Course:** ITEX 320 — Modern Frontend Engineering & Web Fundamentals
**Node version used:** v26.11.1 (assignment requires Node 22+)
**Platform:** Windows 11, PowerShell

---

## Part C — Event-loop ordering lab

### My prediction (written before running)

Based on the usual rule “sync → `nextTick` → promise microtasks → macrotasks”:

```
1 sync start
2 sync inside async fn (before first await)
2b sync end
3 nextTick
4 microtask: promise.then
5 microtask: queueMicrotask
5b microtask: after await
6 macrotask: setTimeout 0
7 macrotask: setImmediate
```

I expected `setTimeout(0)` to beat `setImmediate` and I expected `process.nextTick`
to beat the promise microtasks.

### Actual output

Five consecutive runs of `npm run event-loop` produced:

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

Runs 1–3 ended with `6` then `7`; runs 4–5 ended with `7` then `6`:

```
... 3 nextTick
7 macrotask: setImmediate
6 macrotask: setTimeout 0
```

So the actual stable prefix is:

```
1 → 2 → 2b → 4 → 5 → 5b → 3 → (6/7 in either order)
```

### Predicted vs actual — what I got wrong and why

| Item | Predicted | Actual | Reason |
| --- | --- | --- | --- |
| `nextTick` position | before `promise.then` | after the promise microtasks | In an **ESM** module, Node evaluates the top-level module body inside a V8 microtask. The `nextTick` queue is drained when the current operation/turn ends; when `nextTick` is scheduled from inside that microtask checkpoint, the already-queued promise microtasks run first. |
| `setTimeout(0)` vs `setImmediate` | `setTimeout` first | both orders observed | `setTimeout(…, 0)` is clamped to about 1 ms, so from the main module the timer may not have expired when the timers phase runs. `setImmediate` runs in the check phase and can win. The order is genuinely timing-dependent. |

I verified the ESM point by running the same four lines from a `.cjs` file,
`node -e` (CJS), and a `.mjs` file:

```
# nexttick.cjs / node -e (CommonJS)
sync1
sync2
nextTick        <-- nextTick wins
promise
queueMicrotask

# nexttick.mjs (ES Modules)
sync1
sync2
promise         <-- promise microtasks win
queueMicrotask
nextTick
```

This is a real ESM/CJS difference, not a bug in the lab. The assignment’s
“expected” `3 nextTick` before `4 promise.then` is the CommonJS ordering; the
provided `src/event-loop.js` is ESM because `package.json` has `"type": "module"`.

### Why `setTimeout(0)` vs `setImmediate` can vary

Both are **macrotasks**, but they run in different event-loop phases:

- `setTimeout(…, 0)` is a **timers** callback. Node clamps the delay to at least
  ~1 ms, so it is only ready once that millisecond has elapsed.
- `setImmediate` is a **check** callback, which runs after the poll phase.

From the main module, the timers phase can run before the 1 ms timer is due, in
which case the check phase (`setImmediate`) runs first. If the timer is already
due when the loop reaches the timers phase, `setTimeout` runs first. That is why
the same file can print `6, 7` on one run and `7, 6` on the next. Inside an I/O
callback the check phase always follows the poll phase, so `setImmediate` is
deterministic there.

### Microtask starvation (`npm run starvation`)

Actual output:

```
microtasks done
timer fires only after microtasks drain
```

`spin()` recursively queues 100,000 microtasks. The event loop **must** drain the
microtask queue completely before it advances to the timers phase, so the
`setTimeout(…, 0)` callback cannot run until every microtask has finished. A
timer is a macrotask; a self-sustaining microtask chain therefore starves timers
(and I/O) until it ends.

---

## Short answers

### 1. CommonJS vs ES Modules — two differences

1. **Syntax and loading.** CJS uses `require()` / `module.exports` and loads
   synchronously at runtime. ESM uses static `import` / `export`, is analysed
   before execution, and supports asynchronous loading and **top-level await**.
2. **Tree-shaking and static analysis.** ESM exports are statically analysable,
   so bundlers can drop unused code (tree-shaking). CJS exports are produced by
   arbitrary runtime code, so this is much harder.

(A third practical difference: CJS has `__dirname` / `__filename`; ESM uses
`import.meta.dirname` / `import.meta.url`, or `createRequire()` for CJS interop.)

### 2. Why `await` does not block the thread

`await` only **suspends the current `async` function**. The function returns a
pending Promise to its caller and gives control back to the event loop. When the
awaited Promise settles, the rest of the function is resumed as a **microtask**.
JavaScript still has a single thread, so other timers, I/O and user code can run
while the function is paused. `await` is essentially syntax sugar for
`.then(continuation)`.

### 3. Why microtasks run before `setTimeout(…, 0)`

After the current task finishes, the event loop drains the microtask queue
(and Node’s `nextTick` queue) **before** moving to the next phase of the loop.
`setTimeout(…, 0)` schedules a **macrotask** in the timers phase, and its delay
is clamped to about 1 ms, so it runs in a later loop turn. That is why
`Promise.then`, `queueMicrotask` and `await` continuations always run before a
zero-delay timer.

---

## Bonus — AbortSignal support (+2)

`src/async-utils.js` supports cancellation:

- `sleep(ms, { signal })` — clears its timer and rejects with the signal’s
  `reason` (an `AbortError` by default).
- `retry(fn, { retries, delayMs, signal })` — throws before the first attempt if
  the signal is already aborted, passes the signal to `fn` as its second
  argument, aborts the exponential-backoff sleep, and lets `AbortError`
  propagate instead of retrying.
- `withTimeout(promise, ms, { signal })` — races the promise, the timeout and
  the abort; always clears the timer and removes the abort listener in
  `finally`.

Six bonus tests live in `test/abort.test.js`. Note that `withTimeout` can only
stop *waiting*; to actually cancel the underlying work, pass the same signal to
the operation itself (as the tests do with `sleep(…, { signal })`).

---

## Results

```
ℹ tests 25
ℹ pass 25
ℹ fail 0
```

The full captured output is in `docs/test-output.txt`, and the event-loop runs
are in `docs/event-loop-output.txt`.
