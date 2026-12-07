const { createServer } = require('node:http');

function handleRequest(request, response) {
  const pathname = new URL(request.url, 'http://localhost').pathname;
  if (pathname !== '/') {
    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Página no encontrada');
    return;
  }

  response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  response.end(`<!doctype html>
<html lang="es">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Hola mundo</title>
<h1>Hola mundo</h1>
</html>`);
}

if (require.main === module) {
  const port = Number(process.env.PORT ?? 3000);
  createServer(handleRequest).listen(port, '0.0.0.0', () => {
    console.log(`Aplicación disponible en el puerto ${port}`);
  });
}

module.exports = { handleRequest };
