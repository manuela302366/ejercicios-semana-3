// ============================================================
// EJERCICIO 4 · El top de préstamos
// Libro Abierto · Algoritmia 2 · Semana 3 · Día 3
// Tipo: RETO
// ============================================================
// Libro Abierto v1.0 muestra los más prestados y sugiere títulos mientras
// alguien escribe. Es contar, ordenar y mostrar: todo lo de la semana junto.
//
// Ejecuta con:  node 04-top-prestados.js
// ============================================================
const { probar, resumen } = require("../../pruebas");

// ------------------------------------------------------------
// 4.1 · TODO: topPrestados(prestamos, n)
// prestamos = lista con un título por cada préstamo (hay repetidos).
// Devuelve los n títulos MÁS prestados, del que más al que menos.
// Si empatan, orden alfabético.
//   topPrestados(["Dune", "Emma", "Dune", "Ulises"], 2) → ["Dune", "Emma"]
//   topPrestados(["B", "A", "B", "A", "C"], 2)         → ["A", "B"]
// Pasos: 1) cuenta con un Map  2) ordena por veces y luego por título
//        3) quédate con los primeros n y devuelve solo los títulos.
// ------------------------------------------------------------
function topPrestados(prestamos, n) {
  // TODO
  return [];
}

// ------------------------------------------------------------
// 4.2 · TODO: autocompletar(titulos, prefijo, limite)
// Devuelve hasta `limite` títulos que EMPIEZAN con el prefijo, sin importar
// mayúsculas, ordenados de la A a la Z.
//   autocompletar(["Dune", "Don Quijote", "Drácula", "Emma"], "d", 2)
//       → ["Don Quijote", "Drácula"]
// Pista: toLowerCase, startsWith, sort y slice.
// ------------------------------------------------------------
function autocompletar(titulos, prefijo, limite) {
  // TODO
  return [];
}

// ------------------------------------------------------------
// PRUEBAS (no las modifiques)
// ------------------------------------------------------------
probar("4.1 los dos más prestados", () => topPrestados(["Dune", "Emma", "Dune", "Ulises"], 2), ["Dune", "Emma"]);
probar("4.1 empate: gana el alfabético", () => topPrestados(["B", "A", "B", "A", "C"], 2), ["A", "B"]);
probar("4.1 n mayor que los títulos distintos", () => topPrestados(["A", "B", "A"], 10), ["A", "B"]);
probar("4.1 sin préstamos", () => topPrestados([], 3), []);
probar("4.1 n = 0", () => topPrestados(["A"], 0), []);
probar("4.1 el ranking completo", () => topPrestados(["Dune", "Emma", "Dune", "Ulises", "Emma", "Dune"], 3), ["Dune", "Emma", "Ulises"]);
probar("4.1 no modifica la lista de entrada", () => { const l = ["B", "A", "B"]; topPrestados(l, 1); return l; }, ["B", "A", "B"]);
const titulos = ["Dune", "Don Quijote", "Drácula", "Emma"];
probar("4.2 prefijo «d» con límite 2", () => autocompletar(titulos, "d", 2), ["Don Quijote", "Drácula"]);
probar("4.2 prefijo «dr»", () => autocompletar(titulos, "dr", 5), ["Drácula"]);
probar("4.2 no distingue mayúsculas", () => autocompletar(titulos, "DU", 5), ["Dune"]);
probar("4.2 prefijo vacío devuelve todos ordenados", () => autocompletar(titulos, "", 10), ["Don Quijote", "Drácula", "Dune", "Emma"]);
probar("4.2 sin coincidencias", () => autocompletar(titulos, "z", 5), []);
probar("4.2 no modifica la lista de títulos", () => { autocompletar(titulos, "d", 5); return titulos; }, ["Dune", "Don Quijote", "Drácula", "Emma"]);
resumen();
