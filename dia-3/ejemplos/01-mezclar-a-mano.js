// ============================================================
// Ejercicio de prueba 1 · Mezclar a mano
// Libro Abierto · Algoritmia 2 · Semana 3 · Día 3
// Ejecuta con:  node 01-mezclar-a-mano.js
// ============================================================
const { probar, resumen } = require("../../pruebas");

// Mezcla [2, 9, 14] y [3, 4, 20] en una sola lista ordenada.
// Dos marcadores, i y j, uno en cada lista. En cada paso pasa el menor y su
// marcador avanza. Mira la traza que imprime.

function mezclarConTraza(izq, der) {
  const res = [];
  let i = 0;
  let j = 0;
  while (i < izq.length && j < der.length) {
    if (izq[i] <= der[j]) {
      console.log(`${izq[i]} contra ${der[j]} → pasa ${izq[i]}`);
      res.push(izq[i++]);
    } else {
      console.log(`${izq[i]} contra ${der[j]} → pasa ${der[j]}`);
      res.push(der[j++]);
    }
  }
  console.log("sobra:", izq.slice(i), der.slice(j));
  return res.concat(izq.slice(i), der.slice(j));
}

const resultado = mezclarConTraza([2, 9, 14], [3, 4, 20]);
console.log("→", resultado, "\n");
probar("la mezcla queda ordenada", () => resultado, [2, 3, 4, 9, 14, 20]);
resumen();
