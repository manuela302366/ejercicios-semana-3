// ============================================================
// Los algoritmos del día: búsqueda lineal y binaria
// Libro Abierto · Algoritmia 2 · Semana 3 · Día 1
// Ejecuta con:  node 00-algoritmos-del-dia.js
// ============================================================

// Aquí está todo el código de las diapositivas. Ejecútalo, cámbialo y mira qué pasa.

// ---------- Búsqueda lineal ----------
function buscarLineal(lista, objetivo) {
  for (let i = 0; i < lista.length; i++) {
    if (lista[i] === objetivo) return i;
  }
  return -1; // no está
}

const libros = ["Dune", "Emma", "Ulises", "Drácula"];
console.log("lineal «Ulises»:", buscarLineal(libros, "Ulises")); // 2
console.log("lineal «Hamlet»:", buscarLineal(libros, "Hamlet")); // -1

// ---------- Lineal con objetos ----------
const catalogo = [
  { titulo: "Dune", autor: "Herbert" },
  { titulo: "Emma", autor: "Austen" },
  { titulo: "Persuasión", autor: "Austen" },
];
function primeroDe(lista, autor) {
  for (const libro of lista) {
    if (libro.autor === autor) return libro;
  }
  return null;
}
console.log("primer libro de Austen:", primeroDe(catalogo, "Austen").titulo); // "Emma"

// ---------- Lineal contando comparaciones ----------
function buscarContando(lista, objetivo) {
  let comparaciones = 0;
  for (let i = 0; i < lista.length; i++) {
    comparaciones++;
    if (lista[i] === objetivo) return { indice: i, comparaciones };
  }
  return { indice: -1, comparaciones };
}

// ---------- Búsqueda binaria (la lista DEBE estar ordenada) ----------
function buscarBinaria(lista, objetivo) {
  let ini = 0;
  let fin = lista.length - 1;
  while (ini <= fin) {
    const medio = Math.floor((ini + fin) / 2);
    if (lista[medio] === objetivo) return medio;
    if (lista[medio] < objetivo) ini = medio + 1;
    else fin = medio - 1;
  }
  return -1;
}

const ids = [3, 8, 15, 21, 34, 55, 72, 90];
console.log("binaria 72:", buscarBinaria(ids, 72)); // 6
console.log("binaria 40:", buscarBinaria(ids, 40)); // -1

// ---------- Binaria contando pasos ----------
function binariaContando(lista, objetivo) {
  let ini = 0, fin = lista.length - 1, pasos = 0;
  while (ini <= fin) {
    pasos++;
    const medio = Math.floor((ini + fin) / 2);
    if (lista[medio] === objetivo) return { indice: medio, pasos };
    if (lista[medio] < objetivo) ini = medio + 1;
    else fin = medio - 1;
  }
  return { indice: -1, pasos };
}

// ---------- Lineal contra binaria (peor caso) ----------
console.log("\nElementos | Lineal | Binaria");
for (const n of [10, 1000, 1000000]) {
  const lista = Array.from({ length: n }, (_, i) => i + 1);
  const lineal = buscarContando(lista, n + 1).comparaciones;
  const binaria = binariaContando(lista, n + 1).pasos;
  console.log(String(n).padStart(9), "|", String(lineal).padStart(6), "|", String(binaria).padStart(7));
}
