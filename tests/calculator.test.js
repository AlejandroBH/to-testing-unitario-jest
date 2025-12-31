// calculator.test.js
const math = require("../functions/math");
const calcularTotal = require("../functions/calculator");

// Spy en función específica
const spySumar = jest.spyOn(math, "sumar");

describe("calcularTotal", () => {
  afterEach(() => {
    spySumar.mockRestore(); // Limpiar spy
  });

  test("calcula total correctamente", () => {
    const precios = [10, 20, 30];
    const resultado = calcularTotal(precios);

    expect(resultado).toBe(60);
    expect(spySumar).toHaveBeenCalledTimes(2); // Llamado 2 veces en reduce
  });
});
