// ============================================================
// Los algoritmos del día: Bubble, Selection e Insertion
// Libro Abierto · Algoritmia 2 · Semana 3 · Día 2
// Ejecuta con:  node 00-algoritmos-del-dia.js
// ============================================================

function bubbleSort(lista) {
  const a = [...lista];
  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < a.length - 1 - i; j++) {
      // si están al revés, se intercambian
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
      }
    }
  }
  return a;
}

function selectionSort(lista) {
  const a = [...lista];
  for (let i = 0; i < a.length - 1; i++) {
    let menor = i;
    for (let j = i + 1; j < a.length; j++) {
      if (a[j] < a[menor]) menor = j;
    }
    [a[i], a[menor]] = [a[menor], a[i]];
  }
  return a;
}

function insertionSort(lista) {
  const a = [...lista];
  for (let i = 1; i < a.length; i++) {
    const actual = a[i]; // la carta en la mano
    let j = i - 1;
    while (j >= 0 && a[j] > actual) {
      a[j + 1] = a[j]; // correr a la derecha
      j--;
    }
    a[j + 1] = actual; // soltarla en su hueco
  }
  return a;
}

const notas = [5, 3, 8, 1];
console.log("bubble   :", bubbleSort(notas));
console.log("selection:", selectionSort(notas));
console.log("insertion:", insertionSort(notas));
console.log("la original no cambió:", notas);

// ---------- Comparadores ----------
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

function selectionPor(lista, comparar) {
  const a = [...lista];
  for (let i = 0; i < a.length - 1; i++) {
    let menor = i;
    for (let j = i + 1; j < a.length; j++) {
      if (comparar(a[j], a[menor]) < 0) menor = j;
    }
    [a[i], a[menor]] = [a[menor], a[i]];
  }
  return a;
}

const porAutor = (x, y) => x.autor.localeCompare(y.autor);

// ---------- Estabilidad ----------
const libros = [
  { titulo: "Dune", autor: "Herbert" },
  { titulo: "Mesías", autor: "Herbert" },
  { titulo: "Emma", autor: "Austen" },
];
console.log("\ninsertion por autor:", insertionPor(libros, porAutor).map((l) => l.titulo)); // Emma, Dune, Mesías
console.log("selection por autor:", selectionPor(libros, porAutor).map((l) => l.titulo)); // Emma, Mesías, Dune
console.log("→ Dune y Mesías tienen el mismo autor: Insertion los deja como estaban (estable); Selection los invirtió.");
