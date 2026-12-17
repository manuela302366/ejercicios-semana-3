// ============================================================
// pruebas.js · Ayudante para verificar tus respuestas
// ⚠️ NO modifiques este archivo.
//
// probar("nombre", () => miFuncion(...), valorEsperado)
//   ✅ si lo que devuelve tu función es igual a lo esperado
//   ❌ si no, y te muestra qué esperaba y qué obtuvo
// Si tu función lanza un error, la prueba lo muestra y sigue con las demás.
// ============================================================
const { isDeepStrictEqual, inspect } = require("util");

let total = 0;
let correctas = 0;

function probar(nombre, obtener, esperado) {
  let obtenido;
  try {
    obtenido = typeof obtener === "function" ? obtener() : obtener;
  } catch (error) {
    obtenido = `ERROR → ${error.message}`;
  }
  total++;
  if (isDeepStrictEqual(obtenido, esperado)) {
    correctas++;
    console.log(`✅ ${nombre}`);
  } else {
    console.log(`❌ ${nombre}`);
    console.log(`     esperado: ${inspect(esperado, { depth: 4, breakLength: 100 })}`);
    console.log(`     obtenido: ${inspect(obtenido, { depth: 4, breakLength: 100 })}`);
  }
}

function resumen() {
  console.log(`\nResultado: ${correctas} de ${total} pruebas correctas`);
  if (correctas === total) console.log("🎉 ¡Ejercicio completo! Haz commit y anota tus decisiones.");
}

module.exports = { probar, resumen };
