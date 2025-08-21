
window.process = window.process || { env: { NODE_ENV: 'test' } };

if (!('crypto' in window) || !('randomUUID' in crypto)) {
  let i = 0;
  window.crypto = window.crypto || {};
  window.crypto.randomUUID = () => `test-id-${++i}`;
}
