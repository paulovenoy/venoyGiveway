const test = require('node:test');
const assert = require('node:assert/strict');
const { once } = require('node:events');
const WebSocket = require('ws');
const server = require('../server');

test('um painel recém-aberto recebe a quantidade de participantes já conectados', async t => {
  const sockets = [];
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(async () => {
    for (const socket of sockets) socket.terminate();
    await new Promise(resolve => server.close(resolve));
  });
  async function connect() {
    const socket = new WebSocket('ws://127.0.0.1:' + server.address().port);
    sockets.push(socket);
    await once(socket, 'open');
    return socket;
  }
  await connect();
  const panel = await connect();
  const update = once(panel, 'message', { signal: AbortSignal.timeout(3000) });
  panel.send(JSON.stringify({ action: 'admin' }));
  const [message] = await update;
  assert.deepEqual(JSON.parse(message), { action: 'clientCountUpdate', count: 1 });
});
