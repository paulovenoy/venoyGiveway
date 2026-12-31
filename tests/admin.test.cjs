const test = require('node:test');
const assert = require('node:assert/strict');
const { page } = require('./browser.cjs');

test('Registro do painel', () => {
  const { socket } = page('admin');
  socket.events.open();
  assert.deepEqual(socket.sent, [{ action: 'admin' }]);
});
