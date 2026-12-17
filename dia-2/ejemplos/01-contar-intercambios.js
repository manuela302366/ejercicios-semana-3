// ============================================================
// Ejercicio de prueba 1 · Contar los intercambios de Bubble
// Libro Abierto · Algoritmia 2 · Semana 3 · Día 2
// Ejecuta con:  node 01-contar-intercambios.js
// ============================================================
const { probar, resumen } = require("../../pruebas");

// ¿Cuántos intercambios hace Bubble Sort para ordenar [5, 3, 8, 1]?
//   pasada 1: 5↔3 (cambio 1), 5 y 8 bien, 8↔1 (cambio 2)  → [3, 5, 1, 8]
//   pasada 2: 5↔1 (cambio 3)                               → [3, 1, 5, 8]
//   pasada 3: 3↔1 (cambio 4)                               → [1, 3, 5, 8]
// Total: 4.

function bubbleContando(lista) {
  const a = [...lista];
  let cambios = 0;
  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < a.length - 1 - i; j++) {
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        cambios++;
      }
    }
  }
  return { lista: a, cambios };
}

console.log(bubbleContando([5, 3, 8, 1]));
probar("ordena [5, 3, 8, 1]", () => bubbleContando([5, 3, 8, 1]).lista, [1, 3, 5, 8]);
probar("hace 4 intercambios", () => bubbleContando([5, 3, 8, 1]).cambios, 4);
probar("ordenada: 0 intercambios", () => bubbleContando([1, 2, 3]).cambios, 0);
resumen();
