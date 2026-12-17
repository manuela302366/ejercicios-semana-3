// ============================================================
// EJERCICIO 1 · Lo que sobra al mezclar
// Libro Abierto · Algoritmia 2 · Semana 3 · Día 3
// Tipo: COMPLETAR
// ============================================================
// Mezclar es la cremallera: en cada paso pasa el menor de los dos frentes.
// Cuando una de las dos listas se acaba, la otra todavía puede tener datos.
// Si no los copias, se pierden.
//
// Ejecuta con:  node 01-mezclar-sobrantes.js
// ============================================================
const { probar, resumen } = require("../../pruebas");

// ------------------------------------------------------------
// 1.1 · TODO: mezclar(izq, der)
// El while principal ya está. Falta agregar lo que sobró.
//   mezclar([1, 4, 9], [2, 3, 10, 12]) → [1, 2, 3, 4, 9, 10, 12]
// Pista: i y j marcan lo que NO se usó. slice(i) y slice(j).
// ------------------------------------------------------------
function mezclar(izq, der) {
  const res = [];
  let i = 0;
  let j = 0;
  while (i < izq.length && j < der.length) {
    if (izq[i] <= der[j]) res.push(izq[i++]);
    else res.push(der[j++]);
  }
  // TODO: agrega lo que sobre de izq y de der
  return res;
}

// ------------------------------------------------------------
// 1.2 · TODO: mezclarTres(a, b, c)
// Mezcla tres listas ya ordenadas. Reutiliza mezclar: no repitas el while.
//   mezclarTres([1, 5], [2, 6], [3, 4]) → [1, 2, 3, 4, 5, 6]
// ------------------------------------------------------------
function mezclarTres(a, b, c) {
  // TODO
  return [];
}

// ------------------------------------------------------------
// PRUEBAS (no las modifiques)
// ------------------------------------------------------------
probar("1.1 el ejemplo", () => mezclar([1, 4, 9], [2, 3, 10, 12]), [1, 2, 3, 4, 9, 10, 12]);
probar("1.1 sobra la izquierda", () => mezclar([5, 6, 7], [1]), [1, 5, 6, 7]);
probar("1.1 sobra la derecha", () => mezclar([1], [5, 6, 7]), [1, 5, 6, 7]);
probar("1.1 izquierda vacía", () => mezclar([], [1, 2]), [1, 2]);
probar("1.1 derecha vacía", () => mezclar([5], []), [5]);
probar("1.1 ambas vacías", () => mezclar([], []), []);
probar("1.1 con repetidos", () => mezclar([2, 2], [2, 3]), [2, 2, 2, 3]);
probar("1.1 el ejemplo de clase", () => mezclar([2, 9, 14], [3, 4, 20]), [2, 3, 4, 9, 14, 20]);
probar("1.2 tres listas", () => mezclarTres([1, 5], [2, 6], [3, 4]), [1, 2, 3, 4, 5, 6]);
probar("1.2 con una vacía", () => mezclarTres([], [1, 3], [2]), [1, 2, 3]);
resumen();
