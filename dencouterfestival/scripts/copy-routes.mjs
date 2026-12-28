// GitHub Pages kent de routes van React niet. Met een kopie van index.html per pagina
// werken rechtstreekse links en verversen; 404.html vangt alle andere adressen op.
// Nieuwe pagina in src/App.js? Voeg ze hier ook toe.
import { copyFileSync } from 'node:fs';

const routes = ['info', 'sponsors', 'line-up', 'timetable', 'wall-of-fame', '404'];

for (const route of routes) {
  copyFileSync('build/index.html', `build/${route}.html`);
}
