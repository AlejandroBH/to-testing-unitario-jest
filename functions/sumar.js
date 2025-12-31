// 2. GREEN: Implementación mínima
// function sumar(a, b) {
//   return a + b;
// }

// 3. REFACTOR: Mejorar sin cambiar comportamiento
function sumar(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new Error("Ambos argumentos deben ser números");
  }
  return a + b;
}

module.exports = sumar;
