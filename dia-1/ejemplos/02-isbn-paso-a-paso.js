// ============================================================
// Ejercicio de prueba 2 · ¿En qué posición está el ISBN 171?
// Libro Abierto · Algoritmia 2 · Semana 3 · Día 1
// Ejecuta con:  node 02-isbn-paso-a-paso.js
// ============================================================
const { probar, resumen } = require("../../pruebas");

// Los ISBN están ORDENADOS. Encuentra la posición del 171 con búsqueda binaria
// y mira la traza: cada fila es una vuelta del while.

function buscarBinariaConTraza(lista, objetivo) {
  let ini = 0;
  let fin = lista.length - 1;
  let paso = 0;
  while (ini <= fin) {
    paso++;
    const medio = Math.floor((ini + fin) / 2);
    console.log(`paso ${paso}: ini=${ini} fin=${fin} medio=${medio} valor=${lista[medio]}`);
    if (lista[medio] === objetivo) return medio;
    if (lista[medio] < objetivo) ini = medio + 1;
    else fin = medio - 1;
  }
  return -1;
}

const isbns = [101, 105, 120, 134, 150, 171, 190];
console.log("Buscando 171:");
const posicion = buscarBinariaConTraza(isbns, 171);
console.log("→ posición", posicion, "\n");
console.log("Buscando 100 (no existe):");
buscarBinariaConTraza(isbns, 100);
console.log("");

probar("171 está en la posición 5", () => posicion, 5);
probar("100 no existe → -1", () => buscarBinariaConTraza(isbns, 100), -1);
resumen();
