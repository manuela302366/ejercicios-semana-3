// ============================================================
// EJERCICIO 2 · Recursión infinita
// Libro Abierto · Algoritmia 2 · Semana 3 · Día 3
// Tipo: CORREGIR ERRORES
// ============================================================
// Quick Sort elige un pivote y reparte: menores a un lado, mayores al otro.
// El pivote queda en su sitio final. Si lo repartes junto con los demás,
// nunca terminas. Y un segundo clásico de JavaScript: sort() sin comparador.
//
// Ejecuta con:  node 02-bug-quick-sort.js
// ============================================================
const { probar, resumen } = require("../../pruebas");

// ------------------------------------------------------------
// 2.1 · 🐞 BUG: quick(lista)
// SÍNTOMA: quick([3, 1, 2]) lanza «Maximum call stack size exceeded».
// Pista: traza con [3, 1, 2]. El pivote es 2. ¿En qué lista termina el 2?
// ¿Cambia el tamaño de esa lista en la siguiente llamada?
// ------------------------------------------------------------
function quick(lista) {
  if (lista.length <= 1) return lista;
  const pivote = lista[lista.length - 1];
  const menores = [];
  const mayores = [];
  for (const x of lista) {
    if (x < pivote) menores.push(x);
    else mayores.push(x);
  }
  return [...quick(menores), pivote, ...quick(mayores)];
}

// ------------------------------------------------------------
// 2.2 · 🐞 BUG: ordenarNumeros(lista)
// SÍNTOMA: ordenarNumeros([10, 9, 100]) devuelve [10, 100, 9].
// Por defecto sort() ordena como TEXTO: "10" < "100" < "9".
// Pista: dale un comparador. Y no modifiques la lista original.
// ------------------------------------------------------------
function ordenarNumeros(lista) {
  return [...lista].sort();
}

// ------------------------------------------------------------
// PRUEBAS (no las modifiques)
// ------------------------------------------------------------
probar("2.1 [3, 1, 2]", () => quick([3, 1, 2]), [1, 2, 3]);
probar("2.1 [5, 3, 8, 1]", () => quick([5, 3, 8, 1]), [1, 3, 5, 8]);
probar("2.1 con repetidos", () => quick([2, 1, 2, 1, 2]), [1, 1, 2, 2, 2]);
probar("2.1 lista vacía", () => quick([]), []);
probar("2.1 un elemento", () => quick([4]), [4]);
probar("2.1 ya ordenada", () => quick([1, 2, 3, 4, 5, 6]), [1, 2, 3, 4, 5, 6]);
probar("2.1 al revés", () => quick([6, 5, 4, 3, 2, 1]), [1, 2, 3, 4, 5, 6]);
probar("2.1 coincide con sort en una lista larga", () => {
  const l = Array.from({ length: 200 }, (_, i) => (i * 7919) % 101);
  return quick(l).join(",") === [...l].sort((a, b) => a - b).join(",");
}, true);
probar("2.2 [10, 9, 100]", () => ordenarNumeros([10, 9, 100]), [9, 10, 100]);
probar("2.2 con negativos", () => ordenarNumeros([3, -1, 20, 2]), [-1, 2, 3, 20]);
probar("2.2 no modifica la original", () => { const l = [10, 9, 100]; ordenarNumeros(l); return l; }, [10, 9, 100]);
resumen();
