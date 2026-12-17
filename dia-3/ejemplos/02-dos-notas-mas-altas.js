// ============================================================
// Ejercicio de prueba 2 · Las 2 notas más altas
// Libro Abierto · Algoritmia 2 · Semana 3 · Día 3
// Ejecuta con:  node 02-dos-notas-mas-altas.js
// ============================================================
const { probar, resumen } = require("../../pruebas");

// Dada una lista de notas, devuelve las 2 más altas, de mayor a menor.
//   1. Ordenamos con mergeSort (de menor a mayor).
//   2. Tomamos las dos últimas con slice(-2).
//   3. Las damos vuelta con reverse().

function mezclar(izq, der) {
  const res = [];
  let i = 0;
  let j = 0;
  while (i < izq.length && j < der.length) {
    if (izq[i] <= der[j]) res.push(izq[i++]);
    else res.push(der[j++]);
  }
  return res.concat(izq.slice(i), der.slice(j));
}
function mergeSort(lista) {
  if (lista.length <= 1) return lista;
  const medio = Math.floor(lista.length / 2);
  return mezclar(mergeSort(lista.slice(0, medio)), mergeSort(lista.slice(medio)));
}

function dosMasAltas(notas) {
  const orden = mergeSort(notas);
  return orden.slice(-2).reverse();
}

probar("las dos más altas", () => dosMasAltas([90, 75, 100, 60, 85]), [100, 90]);
probar("con repetidas", () => dosMasAltas([80, 80, 70]), [80, 80]);
probar("una sola nota", () => dosMasAltas([70]), [70]);
resumen();
