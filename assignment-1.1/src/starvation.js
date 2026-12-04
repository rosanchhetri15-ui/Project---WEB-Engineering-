// Part C - microtask starvation demo.
// The 100k recursively queued microtasks must drain before the timer callback
// gets a chance to run. Run with: npm run starvation
let n = 0;

setTimeout(() => console.log('timer fires only after microtasks drain'), 0);

function spin() {
  if (n++ < 1e5) queueMicrotask(spin);
  else console.log('microtasks done');
}

spin();
