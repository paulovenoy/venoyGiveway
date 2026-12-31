const test = require('node:test');
const assert = require('node:assert/strict');
const { page } = require('./browser.cjs');

test('Registro do painel', () => {
  const { socket } = page('admin');
  socket.events.open();
  assert.deepEqual(socket.sent, [{ action: 'admin' }]);
});

test('Quantidade de participantes', () => {
  const { get, receive } = page('admin');
  receive({ action: 'clientCountUpdate', count: 7 });
  assert.equal(get('clientCount').innerText, 7);
});

test('Contagem após a última saída', () => {
  const { get, receive } = page('admin');
  receive({ action: 'clientCountUpdate', count: 1 });
  receive({ action: 'clientCountUpdate', count: 0 });
  assert.equal(get('clientCount').innerText, 0);
});

test('Mensagens alheias à contagem', () => {
  const { get, receive } = page('admin');
  receive({ action: 'clientCountUpdate', count: 3 });
  receive({ status: 'youlose' });
  assert.equal(get('clientCount').innerText, 3);
});

test('Sorteio com conexão fechada', () => {
  const { socket, get } = page('admin');
  get('draw').events.click();
  assert.equal(socket.sent.length, 0);
  assert.equal(get('message').innerText, '');
});

test('Formato do código da rodada', () => {
  const { socket, get } = page('admin');
  socket.readyState = 1;
  get('draw').events.click();
  assert.match(socket.sent[0].code, /^[A-Z0-9]{4}$/);
  assert.equal(socket.sent[0].action, 'draw');
});

test('Código apresentado pelo painel', () => {
  const { socket, get } = page('admin');
  socket.readyState = 1;
  get('draw').events.click();
  assert.equal(get('message').innerText, socket.sent[0].code);
  assert.ok(get('message').classList.contains('show-message'));
});

test('Confirmação no botão de sorteio', () => {
  const { socket, get } = page('admin');
  socket.readyState = 1;
  get('draw').events.click();
  assert.equal(get('draw').innerText, 'Sorteado!');
});

test('Reconexão do painel', () => {
  const { socket, timers, sockets } = page('admin');
  socket.events.close();
  assert.equal(timers[0].delay, 5000);
  timers[0].callback();
  assert.equal(sockets.length, 2);
  sockets[1].events.open();
  assert.deepEqual(sockets[1].sent, [{ action: 'admin' }]);
});
