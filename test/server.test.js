const assert = require('node:assert/strict');
const { mock, test } = require('node:test');
const { handleRequest } = require('../server');

test('la ruta principal responde con Hola mundo en HTML', () => {
  const response = { writeHead: mock.fn(), end: mock.fn() };

  handleRequest({ url: '/' }, response);

  assert.deepEqual(response.writeHead.mock.calls[0].arguments, [
    200,
    { 'Content-Type': 'text/html; charset=utf-8' },
  ]);
  assert.match(response.end.mock.calls[0].arguments[0], /<h1>Hola mundo<\/h1>/);
});

test('una ruta desconocida devuelve 404', () => {
  const response = { writeHead: mock.fn(), end: mock.fn() };

  handleRequest({ url: '/desconocida' }, response);

  assert.equal(response.writeHead.mock.calls[0].arguments[0], 404);
  assert.equal(response.end.mock.calls[0].arguments[0], 'Página no encontrada');
});
