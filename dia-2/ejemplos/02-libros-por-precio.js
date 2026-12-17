// ============================================================
// Ejercicio de prueba 2 · Ordenar libros por precio
// Libro Abierto · Algoritmia 2 · Semana 3 · Día 2
// Ejecuta con:  node 02-libros-por-precio.js
// ============================================================
const { probar, resumen } = require("../../pruebas");

// Ordena los libros por PRECIO de menor a mayor. Dune y Emma cuestan lo mismo:
// ¿cuál debe quedar primero? Insertion es estable: Dune sigue antes que Emma.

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
  { titulo: "Dune", precio: 30 },
  { titulo: "Emma", precio: 30 },
];
const porPrecio = (x, y) => x.precio - y.precio;

console.log(insertionPor(libros, porPrecio).map((l) => l.titulo));
probar("por precio, con empate estable", () => insertionPor(libros, porPrecio).map((l) => l.titulo), ["Dune", "Emma", "Ulises"]);
probar("la lista original no cambia", () => libros.map((l) => l.titulo), ["Ulises", "Dune", "Emma"]);
resumen();
