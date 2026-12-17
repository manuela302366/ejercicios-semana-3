// ============================================================
// EJERCICIO 3 · Precio y luego título
// Libro Abierto · Algoritmia 2 · Semana 3 · Día 2
// Tipo: COMPLETAR + MODIFICAR
// ============================================================
// Un comparador es el árbitro: recibe dos libros y dice cuál va primero.
//   negativo → x va antes   positivo → y va antes   0 → empate
// Insertion Sort es estable: si dos libros empatan, conservan su orden.
//
// Ejecuta con:  node 03-comparador-precio-titulo.js
// ============================================================
const { probar, resumen } = require("../../pruebas");

// ------------------------------------------------------------
// CÓDIGO QUE YA FUNCIONA (úsalo, no lo cambies)
// ------------------------------------------------------------
function insertionPor(lista, comparar) {
  const a = [...lista];
  for (let i = 1; i < a.length; i++) {
    const actual = a[i];
    let j = i - 1;
    while (j >= 0 && comparar(a[j], actual) > 0) {
      a[j + 1] = a[j];
      j--;
    }
    a[j + 1] = actual;
  }
  return a;
}

const libros = [
  { titulo: "Ulises", precio: 50 },
  { titulo: "Emma", precio: 30 },
  { titulo: "Dune", precio: 30 },
];

// ------------------------------------------------------------
// 3.1 · TODO: porPrecioYTitulo(x, y)
// Primero por precio (menor primero). Si empatan, por título (A-Z).
//   insertionPor(libros, porPrecioYTitulo) → Dune, Emma, Ulises
// Pista: si los precios son distintos, devuelve su resta. Si no, compara
// los títulos con x.titulo.localeCompare(y.titulo).
// ------------------------------------------------------------
const porPrecioYTitulo = (x, y) => {
  // TODO
  return 0;
};

// ------------------------------------------------------------
// 3.2 · TODO: porPrecioDesc(x, y)
// Del más caro al más barato. Si empatan, no cambies el orden (devuelve 0).
// Pista: es la resta al revés.
// ------------------------------------------------------------
const porPrecioDesc = (x, y) => {
  // TODO
  return 0;
};

// ------------------------------------------------------------
// 3.3 · TODO: titulosOrdenados(lista, comparar)
// Devuelve solo los TÍTULOS de la lista ordenada con ese comparador.
//   titulosOrdenados(libros, porPrecioDesc) → ["Ulises", "Emma", "Dune"]
// Fíjate: Emma sigue antes que Dune porque Insertion es estable.
// ------------------------------------------------------------
function titulosOrdenados(lista, comparar) {
  // TODO
  return [];
}

// ------------------------------------------------------------
// PRUEBAS (no las modifiques)
// ------------------------------------------------------------
probar("3.1 precio y luego título", () => insertionPor(libros, porPrecioYTitulo).map((l) => l.titulo), ["Dune", "Emma", "Ulises"]);
probar("3.1 si los precios difieren, manda el precio", () => porPrecioYTitulo({ titulo: "Z", precio: 1 }, { titulo: "A", precio: 2 }) < 0, true);
probar("3.1 con precios iguales, manda el título", () => porPrecioYTitulo({ titulo: "B", precio: 5 }, { titulo: "A", precio: 5 }) > 0, true);
probar("3.1 empate total → 0", () => porPrecioYTitulo({ titulo: "A", precio: 5 }, { titulo: "A", precio: 5 }), 0);
probar("3.2 del más caro al más barato", () => insertionPor(libros, porPrecioDesc).map((l) => l.precio), [50, 30, 30]);
probar("3.2 empate: devuelve 0", () => porPrecioDesc({ precio: 30 }, { precio: 30 }), 0);
probar("3.3 títulos del más caro al más barato", () => titulosOrdenados(libros, porPrecioDesc), ["Ulises", "Emma", "Dune"]);
probar("3.3 estabilidad: los empatados conservan su orden", () => titulosOrdenados(libros, (x, y) => x.precio - y.precio), ["Emma", "Dune", "Ulises"]);
probar("3.3 no modifica la lista original", () => { titulosOrdenados(libros, porPrecioDesc); return libros.map((l) => l.titulo); }, ["Ulises", "Emma", "Dune"]);
resumen();
