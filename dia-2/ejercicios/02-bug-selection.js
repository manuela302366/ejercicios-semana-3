// ============================================================
// EJERCICIO 2 · El 3 desapareció
// Libro Abierto · Algoritmia 2 · Semana 3 · Día 2
// Tipo: CORREGIR ERRORES
// ============================================================
// Selection Sort elige el menor y lo intercambia con la primera posición libre.
// Un intercambio mal escrito pierde datos. Y otro error sutil daña la lista
// original de quien llama a la función. Dos bugs, dos síntomas.
//
// Ejecuta con:  node 02-bug-selection.js
// ============================================================
const { probar, resumen } = require("../../pruebas");

// ------------------------------------------------------------
// 2.1 · 🐞 BUG: selectionSort(lista)
// SÍNTOMA: selectionSort([3, 1, 2]) devuelve [1, 1, 2] en vez de [1, 2, 3].
// Pista: traza con [3, 1, 2]. Mira las dos líneas del intercambio.
// ¿Qué valor tiene a[i] cuando se ejecuta la segunda?
// ------------------------------------------------------------
function selectionSort(lista) {
  const a = [...lista];
  for (let i = 0; i < a.length - 1; i++) {
    let menor = i;
    for (let j = i + 1; j < a.length; j++) {
      if (a[j] < a[menor]) menor = j;
    }
    a[i] = a[menor];
    a[menor] = a[i];
  }
  return a;
}

// ------------------------------------------------------------
// 2.2 · 🐞 BUG: selectionSortSeguro(lista)
// El intercambio está bien, pero después de ordenar, la lista del llamador
// quedó modificada.
// SÍNTOMA: const l = [3, 1, 2]; selectionSortSeguro(l); l → [1, 2, 3]
//          y debería seguir siendo [3, 1, 2].
// Pista: ¿sobre qué arreglo trabaja la función?
// ------------------------------------------------------------
function selectionSortSeguro(lista) {
  const a = lista;
  for (let i = 0; i < a.length - 1; i++) {
    let menor = i;
    for (let j = i + 1; j < a.length; j++) {
      if (a[j] < a[menor]) menor = j;
    }
    [a[i], a[menor]] = [a[menor], a[i]];
  }
  return a;
}

// ------------------------------------------------------------
// PRUEBAS (no las modifiques)
// ------------------------------------------------------------
probar("2.1 [3, 1, 2]", () => selectionSort([3, 1, 2]), [1, 2, 3]);
probar("2.1 [5, 3, 8, 1]", () => selectionSort([5, 3, 8, 1]), [1, 3, 5, 8]);
probar("2.1 con repetidos", () => selectionSort([2, 1, 2, 1]), [1, 1, 2, 2]);
probar("2.1 lista vacía", () => selectionSort([]), []);
probar("2.1 un elemento", () => selectionSort([4]), [4]);
probar("2.1 al revés", () => selectionSort([5, 4, 3, 2, 1]), [1, 2, 3, 4, 5]);
probar("2.1 no pierde ni inventa datos", () => {
  const l = [9, 4, 7, 1, 8, 2, 6];
  return selectionSort(l).join(",") === [...l].sort((a, b) => a - b).join(",");
}, true);
probar("2.2 ordena bien", () => selectionSortSeguro([3, 1, 2]), [1, 2, 3]);
probar("2.2 deja intacta la lista original", () => { const l = [3, 1, 2]; selectionSortSeguro(l); return l; }, [3, 1, 2]);
probar("2.2 devuelve otra lista, no la misma", () => { const l = [1, 2, 3]; return selectionSortSeguro(l) !== l; }, true);
resumen();
