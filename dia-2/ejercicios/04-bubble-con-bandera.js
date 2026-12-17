// ============================================================
// EJERCICIO 4 · Bubble que se detiene
// Libro Abierto · Algoritmia 2 · Semana 3 · Día 2
// Tipo: RETO
// ============================================================
// Si en una pasada completa no hubo NINGÚN intercambio, la lista ya está
// ordenada y no tiene sentido seguir. Esa es la bandera.
// Con una lista ya ordenada pasa de 10 comparaciones a 4.
//
// Ejecuta con:  node 04-bubble-con-bandera.js
// ============================================================
const { probar, resumen } = require("../../pruebas");

// ------------------------------------------------------------
// 4.1 · TODO: bubbleConBandera(lista)
// Bubble Sort que devuelve { lista, comparaciones }.
//   - Trabaja sobre una copia.
//   - Cuenta cada comparación entre vecinos.
//   - Si una pasada no hace intercambios, detente (break).
//   bubbleConBandera([1, 2, 3, 4, 5]).comparaciones → 4
//   bubbleConBandera([5, 4, 3, 2, 1]).comparaciones → 10
// ------------------------------------------------------------
function bubbleConBandera(lista) {
  const a = [...lista];
  let comparaciones = 0;
  // TODO
  return { lista: a, comparaciones };
}

// ------------------------------------------------------------
// 4.2 · TODO: estaOrdenada(lista)
// true si la lista ya está de menor a mayor (los iguales cuentan como ordenados).
//   estaOrdenada([1, 2, 2, 5]) → true      estaOrdenada([2, 1]) → false
// ------------------------------------------------------------
function estaOrdenada(lista) {
  // TODO
  return false;
}

// ------------------------------------------------------------
// PRUEBAS (no las modifiques)
// ------------------------------------------------------------
probar("4.1 ya ordenada: 4 comparaciones", () => bubbleConBandera([1, 2, 3, 4, 5]).comparaciones, 4);
probar("4.1 al revés: 10 comparaciones", () => bubbleConBandera([5, 4, 3, 2, 1]).comparaciones, 10);
probar("4.1 casi ordenada se detiene pronto", () => bubbleConBandera([2, 1, 3, 4, 5]).comparaciones, 7);
probar("4.1 lista vacía", () => bubbleConBandera([]), { lista: [], comparaciones: 0 });
probar("4.1 un elemento", () => bubbleConBandera([7]), { lista: [7], comparaciones: 0 });
probar("4.1 ordena bien", () => bubbleConBandera([5, 3, 8, 1]).lista, [1, 3, 5, 8]);
probar("4.1 no modifica la original", () => { const l = [3, 1, 2]; bubbleConBandera(l); return l; }, [3, 1, 2]);
probar("4.2 ordenada", () => estaOrdenada([1, 2, 2, 5]), true);
probar("4.2 desordenada", () => estaOrdenada([2, 1]), false);
probar("4.2 vacía y de un elemento", () => [estaOrdenada([]), estaOrdenada([3])], [true, true]);
probar("4.2 el resultado de Bubble siempre está ordenado", () => estaOrdenada(bubbleConBandera([9, 2, 7, 4, 4, 1]).lista), true);
resumen();
