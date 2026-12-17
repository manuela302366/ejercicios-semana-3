// ============================================================
// EJERCICIO 2 · ¿Cuántos pasos?
// Libro Abierto · Algoritmia 2 · Semana 3 · Día 1
// Tipo: COMPLETAR + MODIFICAR
// ============================================================
// La búsqueda binaria es más rápida, pero hay que demostrarlo con números.
// Libro Abierto v0.1 pide una tabla comparativa de comparaciones:
// cuántas hace la lineal y cuántas la binaria sobre el mismo catálogo.
//
// Ejecuta con:  node 02-contar-pasos.js
// ============================================================
const { probar, resumen } = require("../../pruebas");

// ------------------------------------------------------------
// CÓDIGO QUE YA FUNCIONA (úsalo, no lo cambies)
// ------------------------------------------------------------
function buscarContando(lista, objetivo) {
  let comparaciones = 0;
  for (let i = 0; i < lista.length; i++) {
    comparaciones++;
    if (lista[i] === objetivo) return { indice: i, comparaciones };
  }
  return { indice: -1, comparaciones };
}

// ------------------------------------------------------------
// 2.1 · TODO: binariaContando(lista, objetivo)
// Búsqueda binaria que cuenta los pasos: uno por cada vuelta del while.
// Devuelve { indice, pasos }. Si no está, indice = -1.
// Con 1.000 libros ordenados, buscar el último toma 10 pasos.
// ------------------------------------------------------------
function binariaContando(lista, objetivo) {
  let ini = 0;
  let fin = lista.length - 1;
  let pasos = 0;

  while (ini <= fin) {
    pasos++; 

  
      let medio = Math.floor(ini + (fin - ini) / 2);

    if (lista[medio] === objetivo) {
      return { indice: medio, pasos };
    } else if (lista[medio] < objetivo) {
      ini = medio + 1;
    } else {
      fin = medio - 1;
    }
  }

  return { indice: -1, pasos };
  
  }
  

// ------------------------------------------------------------
// 2.2 · TODO: comparar(lista, objetivo)
// Devuelve { lineal, binaria } con las comparaciones de cada una.
// Usa buscarContando (lineal) y binariaContando.
//   comparar(mil, 1000) → { lineal: 1000, binaria: 10 }
// ------------------------------------------------------------
function comparar(lista, objetivo) {

  const resLineal = buscarContando(lista, objetivo);
  const resBinaria = binariaContando(lista, objetivo);

  // TODO
  return { lineal: resLineal.pasos,
    binaria: resBinaria.pasos, };
}



// ------------------------------------------------------------
// PRUEBAS (no las modifiques)
// ------------------------------------------------------------
const mil = Array.from({ length: 1000 }, (_, i) => i + 1);
probar("2.1 el último de 1.000", () => binariaContando(mil, 1000), { indice: 999, pasos: 10 });
probar("2.1 el del medio: un solo paso", () => binariaContando(mil, 500), { indice: 499, pasos: 1 });
probar("2.1 el primero", () => binariaContando(mil, 1), { indice: 0, pasos: 9 });
probar("2.1 no está (mayor que todos)", () => binariaContando(mil, 1001), { indice: -1, pasos: 10 });
probar("2.1 lista pequeña", () => binariaContando([3, 8, 15, 21, 34, 55, 72, 90], 72), { indice: 6, pasos: 3 });
probar("2.1 lista vacía", () => binariaContando([], 5), { indice: -1, pasos: 0 });
probar("2.2 comparar en el peor caso", () => comparar(mil, 1000), { lineal: 1000, binaria: 10 });
probar("2.2 la binaria siempre hace menos pasos con 1.000 elementos", () => {
  const c = comparar(mil, 750);
  return c.binaria < c.lineal;
}, true);
resumen();
