// ============================================================
// EJERCICIO 1 · Contar intercambios
// Libro Abierto · Algoritmia 2 · Semana 3 · Día 2
// Tipo: COMPLETAR
// ============================================================
// Bubble hace muchos intercambios; Insertion hace desplazamientos.
// Contarlos te ayuda a ver cuánto trabajo hace cada uno.
// Ejemplo: [5, 3, 8, 1] necesita 4 intercambios en Bubble.
//
// Ejecuta con:  node 01-contar-intercambios.js
// ============================================================
const { probar, resumen } = require("../../pruebas");

// ------------------------------------------------------------
// 1.1 · TODO: bubbleContando(lista)
// Bubble Sort que devuelve CUÁNTOS intercambios hizo (un número).
//   bubbleContando([3, 1, 2])       → 2
//   bubbleContando([5, 4, 3, 2, 1]) → 10
//   bubbleContando([1, 2, 3])       → 0
// No modifiques la lista original: trabaja sobre una copia.
// ------------------------------------------------------------
function bubbleContando(lista) {
  const a = [...lista];
  let cambios = 0;
  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < a.length - 1 - i; j++) {
      // TODO: ¿cuándo se intercambia? ¿cuándo se cuenta?
    }
  }
  return cambios;
}

// ------------------------------------------------------------
// 1.2 · TODO: insertionDesplazamientos(lista)
// Insertion Sort que devuelve cuántas veces CORRIÓ un elemento a la derecha
// (cada a[j + 1] = a[j]). Para [5, 3, 8, 1] son 4, igual que en Bubble.
// Pregunta para pensar: ¿por qué coinciden?
// ------------------------------------------------------------
function insertionDesplazamientos(lista) {
  const a = [...lista];
  let desplazamientos = 0;
  // TODO
  return desplazamientos;
}

// ------------------------------------------------------------
// PRUEBAS (no las modifiques)
// ------------------------------------------------------------
probar("1.1 [3, 1, 2]", () => bubbleContando([3, 1, 2]), 2);
probar("1.1 al revés: el peor caso", () => bubbleContando([5, 4, 3, 2, 1]), 10);
probar("1.1 ya ordenada: ninguno", () => bubbleContando([1, 2, 3]), 0);
probar("1.1 el ejemplo [5, 3, 8, 1]", () => bubbleContando([5, 3, 8, 1]), 4);
probar("1.1 lista vacía", () => bubbleContando([]), 0);
probar("1.1 un elemento", () => bubbleContando([9]), 0);
probar("1.1 no modifica la original", () => { const l = [3, 1, 2]; bubbleContando(l); return l; }, [3, 1, 2]);
probar("1.2 el ejemplo [5, 3, 8, 1]", () => insertionDesplazamientos([5, 3, 8, 1]), 4);
probar("1.2 al revés", () => insertionDesplazamientos([5, 4, 3, 2, 1]), 10);
probar("1.2 ya ordenada", () => insertionDesplazamientos([1, 2, 3]), 0);
probar("1.2 coincide con Bubble en cualquier lista", () => {
  const l = Array.from({ length: 60 }, (_, i) => (i * 37) % 50);
  return insertionDesplazamientos(l) === bubbleContando(l);
}, true);
resumen();
