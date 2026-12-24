// Sirve la versión estática en http://localhost:4173, sin dependencias.
// Solo expone lo mismo que se publica: index.html y assets/.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const RAIZ = path.resolve(__dirname, '..');
const PUERTO = Number(process.env.PORT) || 4173;
const TIPOS = {
	'.html': 'text/html; charset=utf-8',
	'.css': 'text/css; charset=utf-8',
	'.js': 'text/javascript; charset=utf-8',
	'.png': 'image/png',
};

http
	.createServer((req, res) => {
		const { pathname } = new URL(req.url, 'http://localhost');
		const archivo = path.join(RAIZ, pathname === '/' ? 'index.html' : path.normalize(pathname));
		const publicado =
			archivo === path.join(RAIZ, 'index.html') ||
			archivo.startsWith(path.join(RAIZ, 'assets') + path.sep);

		if (!publicado || !fs.existsSync(archivo) || !fs.statSync(archivo).isFile()) {
			res.writeHead(404).end('No encontrado');
			return;
		}

		res.writeHead(200, { 'Content-Type': TIPOS[path.extname(archivo)] || 'application/octet-stream' });
		fs.createReadStream(archivo).pipe(res);
	})
	.listen(PUERTO, () => console.log(`Landing en http://localhost:${PUERTO}`));
