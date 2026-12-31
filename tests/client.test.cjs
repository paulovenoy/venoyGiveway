const test = require('node:test');
const assert = require('node:assert/strict');
const { page } = require('./browser.cjs');

test('Mensagem de estado desconhecido', () => {
  const { get, timers, receive } = page('client');
  receive({ status: 'outro' });
  assert.equal(timers.length, 0);
  assert.equal(get('message').innerText, '');
});
