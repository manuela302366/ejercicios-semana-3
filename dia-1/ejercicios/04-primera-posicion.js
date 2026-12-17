// ============================================================
// EJERCICIO 4 · Con repetidos, la primera
// Libro Abierto · Algoritmia 2 · Semana 3 · Día 1
// Tipo: RETO
// ============================================================
// Libro Abierto tiene varias copias del mismo título. En la lista ordenada
// quedan juntas: [Dune, Dune, Dune, Emma]. Con búsqueda binaria quieres
// la PRIMERA copia, la ÚLTIMA y cuántas hay, sin recorrer la lista entera.
// Idea: al encontrarlo, guarda la posición y sigue buscando hacia un lado.
//
// Ejecuta con:  node 04-primera-posicion.js
// ============================================================
const { probar, resumen } = require("../../pruebas");

// ------------------------------------------------------------
// 4.1 · TODO: primeraPosicion(lista, objetivo)
// Lista ordenada con repetidos. Devuelve la primera posición o -1.
//   primeraPosicion([1, 2, 2, 2, 5], 2) → 1
// Pista: cuando lo encuentres, guarda medio y busca a la IZQUIERDA.
// ------------------------------------------------------------
function primeraPosicion(lista, objetivo) {
  // TODO
  return -1;
}

// ------------------------------------------------------------
// 4.2 · TODO: ultimaPosicionBinaria(lista, objetivo)
// Lo mismo, pero la ÚLTIMA. Es el espejo del 4.1.
//   ultimaPosicionBinaria([1, 2, 2, 2, 5], 2) → 3
// ------------------------------------------------------------
function ultimaPosicionBinaria(lista, objetivo) {
  // TODO
  return -1;
}

// ------------------------------------------------------------
// 4.3 · TODO: contarCopias(lista, objetivo)
// Cuántas veces aparece, usando 4.1 y 4.2 (sin recorrer toda la lista).
//   contarCopias([1, 2, 2, 2, 5], 2) → 3     contarCopias([1, 5], 3) → 0
// ------------------------------------------------------------
function contarCopias(lista, objetivo) {
  // TODO
  return 0;
}

// ------------------------------------------------------------
// PRUEBAS (no las modifiques)
// ------------------------------------------------------------
const lista = [1, 2, 2, 2, 5];
probar("4.1 primera con repetidos", () => primeraPosicion(lista, 2), 1);
probar("4.1 no está → -1", () => primeraPosicion(lista, 3), -1);
probar("4.1 todos iguales", () => primeraPosicion([2, 2, 2], 2), 0);
probar("4.1 sin repetidos", () => primeraPosicion([1, 3, 5], 5), 2);
probar("4.1 lista vacía", () => primeraPosicion([], 2), -1);
probar("4.2 última con repetidos", () => ultimaPosicionBinaria(lista, 2), 3);
probar("4.2 todos iguales", () => ultimaPosicionBinaria([2, 2, 2], 2), 2);
probar("4.2 no está → -1", () => ultimaPosicionBinaria(lista, 3), -1);
probar("4.3 tres copias", () => contarCopias(lista, 2), 3);
probar("4.3 ninguna copia", () => contarCopias(lista, 3), 0);
probar("4.3 una copia", () => contarCopias(lista, 5), 1);
probar("4.3 todas son copias", () => contarCopias([7, 7, 7, 7], 7), 4);
probar("4.3 coincide con contar recorriendo", () => {
  const l = [1, 1, 2, 2, 2, 3, 5, 5, 8, 8, 8, 8, 9];
  return [1, 2, 3, 4, 5, 8, 9, 10].every((v) => contarCopias(l, v) === l.filter((x) => x === v).length);
}, true);
resumen();
