// A tiny CommonJS module, kept to demonstrate CJS <-> ESM interop.
// `module.exports` is the CJS export object. There is no top-level await here.
module.exports = {
  add: (a, b) => a + b,
  version: '1.0.0-cjs',
};
