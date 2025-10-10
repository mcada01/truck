// TS/JS compatible with React Native / Expo
// Import using require fallbacks to avoid interop problems.
let createSagaMiddleware: any;

try {
// normal: most packages export default in CJS -> .default
// eslint-disable-next-line @typescript-eslint/no-var-requires
const mod = require('redux-saga');
createSagaMiddleware = mod && (mod.default || mod);
} catch (e1) {
try {
// fallback to the core package if present
// eslint-disable-next-line @typescript-eslint/no-var-requires
const mod2 = require('@redux-saga/core');
createSagaMiddleware = mod2 && (mod2.default || mod2);
} catch (e2) {
// final fallback -> throw a helpful error
throw new Error(
      'Could not require redux-saga or @redux-saga/core. Make sure redux-saga is installed.'
    );
  }
}

export default createSagaMiddleware;
