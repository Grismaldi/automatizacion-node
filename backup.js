const fs = require('fs');
const path = require('path');

const origen = './origen';
const destino = './backup';

if (!fs.existsSync(destino)) {
  fs.mkdirSync(destino);
}

fs.readdirSync(origen).forEach(file => {
  const rutaOrigen = path.join(origen, file);
  const rutaDestino = path.join(destino, file);

  fs.copyFileSync(rutaOrigen, rutaDestino);
});

console.log("Backup completado ✅");