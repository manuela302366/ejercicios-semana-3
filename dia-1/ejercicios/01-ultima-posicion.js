// ============================================================
// EJERCICIO 1 · La última aparición
// Libro Abierto · Algoritmia 2 · Semana 3 · Día 1
// Tipo: COMPLETAR
// ============================================================
// La búsqueda lineal clásica se detiene en la PRIMERA coincidencia.
// A veces necesitas la ÚLTIMA: el préstamo más reciente de un libro.
// Piensa en la mochila: ¿qué pasa si sigues sacando cosas aunque ya
// encontraste las llaves?
//
// Ejecuta con:  node 01-ultima-posicion.js
// ============================================================
const { probar, resumen } = require("../../pruebas");

// ------------------------------------------------------------
// CÓDIGO QUE YA FUNCIONA (úsalo, no lo cambies)
// ------------------------------------------------------------
function buscarLineal(lista, objetivo) {
  for (let i = 0; i < lista.length; i++) {
    if (lista[i] === objetivo) return i;
  }
  return -1;
}

// ------------------------------------------------------------
// 1.1 · TODO: ultimaPosicion(lista, objetivo)
// Devuelve la ÚLTIMA posición donde aparece el objetivo, o -1.
//   ultimaPosicion([4, 2, 4, 7, 4], 4) → 4
//   ultimaPosicion([4, 2, 7], 9)       → -1
// Pista: no te detengas al encontrarlo; guarda la posición y sigue.
// ------------------------------------------------------------
function ultimaPosicion(lista, objetivo) {
  let ultima= -1;

    for (let i = 0; i < lista.length; i++) {
    if (lista[i] === objetivo){
        ultima= i;
    }
}
     // TODO
  return ultima;
}

// ------------------------------------------------------------
// PRUEBAS (no las modifiques)
// ------------------------------------------------------------
probar("1.1 última aparición con repetidos", () => ultimaPosicion([4, 2, 4, 7, 4], 4), 4);
probar("1.1 sin coincidencia → -1", () => ultimaPosicion([4, 2, 7], 9), -1);
probar("1.1 lista vacía → -1", () => ultimaPosicion([], 4), -1);
probar("1.1 un solo elemento", () => ultimaPosicion([5], 5), 0);
probar("1.1 con textos", () => ultimaPosicion(["Dune", "Emma", "Dune"], "Dune"), 2);
probar("1.1 si aparece una vez, es la primera y la última", () => ultimaPosicion([1, 2, 3], 2), buscarLineal([1, 2, 3], 2));
probar("1.1 no modifica la lista", () => { const l = [1, 2, 1]; ultimaPosicion(l, 1); return l; }, [1, 2, 1]);
resumen();
