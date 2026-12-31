const test = require('node:test');
const assert = require('node:assert/strict');
const { page } = require('./browser.cjs');

test('Mensagem de estado desconhecido', () => {
  const { get, timers, receive } = page('client');
  receive({ status: 'outro' });
  assert.equal(timers.length, 0);
  assert.equal(get('message').innerText, '');
});

test('Animação antes do resultado', () => {
  const { get, timers, receive } = page('client');
  receive({ status: 'youwin', code: 'AB12' });
  assert.ok(get('logo').classList.contains('spin-animation'));
  assert.ok(get('message').classList.contains('hide-message'));
  assert.equal(timers[0].delay, 4100);
});
