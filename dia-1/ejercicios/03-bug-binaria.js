// ============================================================
// EJERCICIO 3 · Encuentra el bug
// Libro Abierto · Algoritmia 2 · Semana 3 · Día 1
// Tipo: CORREGIR ERRORES
// ============================================================
// La binaria tiene un detalle traicionero: un solo carácter mal puesto
// y falla justo con el último candidato. Aquí hay DOS errores distintos.
//
// Ejecuta con:  node 03-bug-binaria.js
// ============================================================
const { probar, resumen } = require("../../pruebas");

// ------------------------------------------------------------
// 3.1 · 🐞 BUG: buscarBinaria(lista, objetivo)
// SÍNTOMA: buscarBinaria([1, 3, 5], 5) devuelve -1 y debería dar 2.
//          buscarBinaria([7], 7) devuelve -1 y debería dar 0.
// Pista: traza con [7]. ¿Qué valen ini y fin? ¿Entra al while?
// ------------------------------------------------------------
function buscarBinaria(lista, objetivo) {
  let ini = 0;
  let fin = lista.length - 1;
  while (ini < fin) {
    const medio = Math.floor((ini + fin) / 2);
    if (lista[medio] === objetivo) return medio;
    if (lista[medio] < objetivo) ini = medio + 1;
    else fin = medio - 1;
  }
  return -1;
}

// ------------------------------------------------------------
// 3.2 · 🐞 BUG: existeIsbn(lista, isbn)
// Debe decir true si el ISBN está en la lista ordenada, false si no.
// SÍNTOMA: existeIsbn([101, 105], 101) devuelve false y debería dar true.
// Pista: ¿qué valor devuelve buscarBinaria cuando lo encuentra en la posición 0?
// ------------------------------------------------------------
function existeIsbn(lista, isbn) {
  return Boolean(buscarBinaria(lista, isbn));
}

// ------------------------------------------------------------
// PRUEBAS (no las modifiques)
// ------------------------------------------------------------
const ids = [3, 8, 15, 21, 34, 55, 72, 90];
probar("3.1 último de tres", () => buscarBinaria([1, 3, 5], 5), 2);
probar("3.1 lista de un elemento", () => buscarBinaria([7], 7), 0);
probar("3.1 el primero", () => buscarBinaria([1, 3, 5], 1), 0);
probar("3.1 el del medio", () => buscarBinaria([1, 3, 5], 3), 1);
probar("3.1 no está", () => buscarBinaria([1, 3, 5], 4), -1);
probar("3.1 lista vacía", () => buscarBinaria([], 4), -1);
probar("3.1 busca el 72", () => buscarBinaria(ids, 72), 6);
probar("3.1 busca el 40 (no está)", () => buscarBinaria(ids, 40), -1);
probar("3.1 encuentra todos los elementos de la lista", () => ids.every((v, i) => buscarBinaria(ids, v) === i), true);
probar("3.2 ISBN en la posición 0", () => existeIsbn([101, 105], 101), true);
probar("3.2 ISBN en la última posición", () => existeIsbn([101, 105], 105), true);
probar("3.2 ISBN que no existe", () => existeIsbn([101, 105], 100), false);
resumen();
