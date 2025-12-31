const calcularImpuesto = require("../functions/testear");

// Tests unitarios
describe("calcularImpuesto", () => {
  test("calcula impuesto correctamente con tasa por defecto", () => {
    // Arrange
    const precio = 100;

    // Act
    const resultado = calcularImpuesto(precio);

    // Assert
    expect(resultado).toBe(21);
  });

  test("calcula impuesto con tasa personalizada", () => {
    const precio = 200;
    const tasa = 0.1;
    const resultado = calcularImpuesto(precio, tasa);
    expect(resultado).toBe(20);
  });

  test("lanza error para precio negativo", () => {
    expect(() => calcularImpuesto(-50)).toThrow("Precio no puede ser negativo");
  });
});
