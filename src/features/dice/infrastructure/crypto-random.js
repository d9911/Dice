/** Cryptographic generator of the browser; unlike Math.random(), its output is not meant to be predictable. */
export function randomUint32() {
  return crypto.getRandomValues(new Uint32Array(1))[0];
}
