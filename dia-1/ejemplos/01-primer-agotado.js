// ============================================================
// Ejercicio de prueba 1 · El primer libro agotado
// Libro Abierto · Algoritmia 2 · Semana 3 · Día 1
// Ejecuta con:  node 01-primer-agotado.js
// ============================================================
const { probar, resumen } = require("../../pruebas");

// Un inventario de libros con sus copias. Devuelve el TÍTULO del primer libro
// con 0 copias, o null si no hay ninguno.
//   1. ¿Qué recorro?  El inventario, libro por libro.
//   2. ¿Qué comparo?  libro.copias === 0
//   3. ¿Cuándo paro?  En el primero que cumpla.
//   4. ¿Y si ninguno cumple?  null.

function primerAgotado(inventario) {
  for (const libro of inventario) {
    if (libro.copias === 0) return libro.titulo;
  }
  return null;
}

const inventario = [
  { titulo: "Dune", copias: 3 },
  { titulo: "Emma", copias: 0 },
  { titulo: "Ulises", copias: 0 },
];

probar("el primero agotado es Emma", () => primerAgotado(inventario), "Emma");
probar("si hay stock de todo → null", () => primerAgotado([{ titulo: "Dune", copias: 3 }]), null);
probar("inventario vacío → null", () => primerAgotado([]), null);
resumen();
