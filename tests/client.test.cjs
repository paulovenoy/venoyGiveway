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

test('Código de quem venceu', () => {
  const { get, timers, receive } = page('client');
  receive({ status: 'youwin', code: 'XZ20' });
  timers[0].callback();
  assert.equal(get('message').innerText, 'XZ20');
  assert.ok(get('body').classList.contains('win'));
});

test('Aviso de vibração para o vencedor', () => {
  const { timers, receive, vibrations } = page('client');
  receive({ status: 'youwin', code: 'AB12' });
  assert.equal(vibrations.length, 0);
  timers[0].callback();
  assert.deepEqual(vibrations, [1000]);
});

test('Resultado sem suporte a vibração', () => {
  const { get, timers, receive, context } = page('client');
  delete context.navigator.vibrate;
  receive({ status: 'youwin', code: 'M123' });
  timers[0].callback();
  assert.equal(get('message').innerText, 'M123');
});

test('Estado visual de quem perdeu', () => {
  const { get, timers, receive } = page('client');
  receive({ status: 'youlose' });
  timers[0].callback();
  assert.ok(get('body').classList.contains('lose'));
  assert.ok(get('message').classList.contains('hide-message'));
});

test('Código anterior após derrota', () => {
  const { get, timers, receive } = page('client');
  receive({ status: 'youwin', code: 'AAAA' });
  timers.shift().callback();
  receive({ status: 'youlose' });
  timers.shift().callback();
  assert.equal(get('message').innerText, '');
  assert.equal(get('message').classList.contains('show-message'), false);
});

test('Fim da rotação do logotipo', () => {
  const { get, timers, receive } = page('client');
  receive({ status: 'youlose' });
  timers[0].callback();
  assert.equal(get('logo').classList.contains('spin-animation'), false);
  assert.ok(get('logo').classList.contains('stop-spin'));
});

test('Nova rodada após derrota', () => {
  const { get, timers, receive } = page('client');
  receive({ status: 'youlose' });
  timers.shift().callback();
  receive({ status: 'youwin', code: 'QW12' });
  assert.equal(get('logo').classList.contains('stop-spin'), false);
  timers.shift().callback();
  assert.equal(get('message').innerText, 'QW12');
});
