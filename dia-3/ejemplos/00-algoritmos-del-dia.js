// ============================================================
// Los algoritmos del día: Merge Sort, Quick Sort, ranking y autocompletar
// Libro Abierto · Algoritmia 2 · Semana 3 · Día 3
// Ejecuta con:  node 00-algoritmos-del-dia.js
// ============================================================

// ---------- Merge Sort ----------
function mezclar(izq, der) {
  const res = [];
  let i = 0, j = 0;
  while (i < izq.length && j < der.length) {
    if (izq[i] <= der[j]) { res.push(izq[i]); i++; }
    else { res.push(der[j]); j++; }
  }
  while (i < izq.length) { res.push(izq[i]); i++; }
  while (j < der.length) { res.push(der[j]); j++; }
  return res;
}

function mergeSort(lista) {
  if (lista.length <= 1) return lista; // caso base
  const medio = Math.floor(lista.length / 2);
  const izq = mergeSort(lista.slice(0, medio));
  const der = mergeSort(lista.slice(medio));
  return mezclar(izq, der); // combinar
}

console.log("mezclar:", mezclar([2, 9, 14], [3, 4, 20])); // [2, 3, 4, 9, 14, 20]
console.log("mergeSort:", mergeSort([38, 27, 43, 3])); // [3, 27, 38, 43]

// ---------- Quick Sort ----------
function quickSort(lista) {
  if (lista.length <= 1) return lista; // caso base
  const pivote = lista[lista.length - 1];
  const menores = [], iguales = [], mayores = [];
  for (const x of lista) {
    if (x < pivote) menores.push(x);
    else if (x > pivote) mayores.push(x);
    else iguales.push(x);
  }
  return [...quickSort(menores), ...iguales, ...quickSort(mayores)];
}
console.log("quickSort:", quickSort([7, 2, 9, 4, 3])); // [2, 3, 4, 7, 9]

// ---------- Ranking de más prestados ----------
const prestamos = ["Dune", "Emma", "Dune", "Ulises", "Emma", "Dune"];
const conteo = new Map();
for (const titulo of prestamos) {
  conteo.set(titulo, (conteo.get(titulo) || 0) + 1);
}
const ranking = [...conteo.entries()].sort((a, b) => b[1] - a[1]);
console.log("ranking:", ranking); // [["Dune", 3], ["Emma", 2], ["Ulises", 1]]

// ---------- Autocompletar ----------
const titulos = ["Dune", "Don Quijote", "Drácula", "Emma"];
function autocompletar(prefijo) {
  const p = prefijo.toLowerCase();
  return titulos.filter((t) => t.toLowerCase().startsWith(p)).sort();
}
console.log("autocompletar «d»:", autocompletar("d")); // ["Don Quijote", "Drácula", "Dune"]
console.log("autocompletar «dr»:", autocompletar("dr")); // ["Drácula"]

// ---------- Cuántas comparaciones hacen los algoritmos (n = 1.000) ----------
function contarMerge(lista) {
  let c = 0;
  const mz = (izq, der) => {
    const r = []; let i = 0, j = 0;
    while (i < izq.length && j < der.length) { c++; if (izq[i] <= der[j]) r.push(izq[i++]); else r.push(der[j++]); }
    return r.concat(izq.slice(i), der.slice(j));
  };
  const ms = (a) => (a.length <= 1 ? a : mz(ms(a.slice(0, Math.floor(a.length / 2))), ms(a.slice(Math.floor(a.length / 2)))));
  ms(lista);
  return c;
}
let semilla = 3;
const aleatoria = Array.from({ length: 1000 }, () => {
  semilla = (semilla * 1103515245 + 12345) % 2147483648;
  return semilla % 100000;
});
console.log("\nMerge Sort con 1.000 aleatorios:", contarMerge(aleatoria), "comparaciones (un básico hace unas 250.000 a 500.000)");
