// ============================================================
// EJERCICIO 3 · Merge Sort con comparador
// Libro Abierto · Algoritmia 2 · Semana 3 · Día 3
// Tipo: MODIFICAR
// ============================================================
// Hoy mergeSort solo ordena números porque compara con <=.
// Para ordenar libros necesita un comparador, igual que Insertion ayer.
// Dos lugares cambian: la comparación en mezclar y las llamadas recursivas.
//
// Ejecuta con:  node 03-merge-sort-comparador.js
// ============================================================
const { probar, resumen } = require("../../pruebas");

// ------------------------------------------------------------
// 3.1 · MODIFICAR: mezclar(izq, der, comparar) y mergeSort(lista, comparar)
//   - comparar(a, b) devuelve negativo, 0 o positivo.
//   - Usa comparar(izq[i], der[j]) <= 0 en lugar de izq[i] <= der[j].
//   - Pasa comparar en las dos llamadas recursivas y en mezclar.
//   - Con empate, el de la IZQUIERDA va primero (así es estable).
//   mergeSort(libros, porTitulo) → libros en orden alfabético
// ------------------------------------------------------------
function mezclar(izq, der) {
  const res = [];
  let i = 0;
  let j = 0;
  while (i < izq.length && j < der.length) {
    // TODO: usa comparar en lugar de <=
    if (izq[i] <= der[j]) res.push(izq[i++]);
    else res.push(der[j++]);
  }
  return res.concat(izq.slice(i), der.slice(j));
}

function mergeSort(lista) {
  if (lista.length <= 1) return lista;
  const medio = Math.floor(lista.length / 2);
  // TODO: pasa comparar en las llamadas
  const izq = mergeSort(lista.slice(0, medio));
  const der = mergeSort(lista.slice(medio));
  return mezclar(izq, der);
}

// ------------------------------------------------------------
// PRUEBAS (no las modifiques)
// ------------------------------------------------------------
const porNumero = (a, b) => a - b;
const porTitulo = (x, y) => x.titulo.localeCompare(y.titulo);
const porPrecio = (x, y) => x.precio - y.precio;
const libros = [
  { titulo: "Ulises", precio: 50 },
  { titulo: "Emma", precio: 30 },
  { titulo: "Dune", precio: 30 },
  { titulo: "Drácula", precio: 20 },
];
probar("3.1 números de menor a mayor", () => mergeSort([5, 3, 8, 1], porNumero), [1, 3, 5, 8]);
probar("3.1 números de mayor a menor", () => mergeSort([5, 3, 8, 1], (a, b) => b - a), [8, 5, 3, 1]);
probar("3.1 libros por título", () => mergeSort(libros, porTitulo).map((l) => l.titulo), ["Drácula", "Dune", "Emma", "Ulises"]);
probar("3.1 libros por precio", () => mergeSort(libros, porPrecio).map((l) => l.precio), [20, 30, 30, 50]);
probar("3.1 estable: Emma sigue antes que Dune", () => mergeSort(libros, porPrecio).map((l) => l.titulo), ["Drácula", "Emma", "Dune", "Ulises"]);
probar("3.1 lista vacía", () => mergeSort([], porNumero), []);
probar("3.1 un elemento", () => mergeSort([7], porNumero), [7]);
probar("3.1 no modifica la original", () => { const l = [3, 1, 2]; mergeSort(l, porNumero); return l; }, [3, 1, 2]);
resumen();
