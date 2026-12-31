const { readFileSync } = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function element() {
  const classes = new Set();
  return {
    innerText: '', className: '', events: {},
    classList: {
      add: key => classes.add(key),
      remove: key => classes.delete(key),
      contains: key => classes.has(key),
      toggle: (key, on) => on ? classes.add(key) : classes.delete(key),
    },
    addEventListener(name, callback) { this.events[name] = callback; },
  };
}

function page(script) {
  const elements = new Map();
  function get(id) {
    if (!elements.has(id)) elements.set(id, element());
    return elements.get(id);
  }
  const sockets = [];
  const timers = [];
  const vibrations = [];
  class Socket {
    static OPEN = 1;
    constructor(url) {
      this.url = url;
      this.readyState = 0;
      this.events = {};
      this.sent = [];
      sockets.push(this);
    }
    addEventListener(event, callback) { this.events[event] = callback; }
    send(message) { this.sent.push(JSON.parse(message)); }
  }
  const context = vm.createContext({
    document: { getElementById: get, querySelector: get },
    console: { log() {}, warn() {}, error() {} },
    WebSocket: Socket,
    setTimeout: (callback, delay) => timers.push({ callback, delay }),
    navigator: { vibrate: delay => vibrations.push(delay) },
  });
  for (const file of ['config', script]) {
    vm.runInContext(readFileSync(path.join(__dirname, '../public/js', file + '.js'), 'utf8'), context);
  }
  const socket = sockets[0];
  function receive(data) { socket.events.message({ data: JSON.stringify(data) }); }
  return { context, get, socket, sockets, timers, vibrations, receive };
}
module.exports = { page };
