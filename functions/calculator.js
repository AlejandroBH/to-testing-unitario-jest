// calculator.js
const math = require("./math");

function calcularTotal(precios) {
  return precios.reduce((total, precio) => {
    return math.sumar(total, precio);
  }, 0);
}

module.exports = calcularTotal;
