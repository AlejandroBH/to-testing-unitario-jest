// Función a testear
function calcularImpuesto(precio, tasa = 0.21) {
  if (precio < 0) throw new Error("Precio no puede ser negativo");
  return precio * tasa;
}

module.exports = calcularImpuesto;
