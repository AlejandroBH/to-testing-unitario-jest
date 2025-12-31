// tests/shoppingCart.test.js
const { calculateCart } = require("../functions/shoppingCart");

describe("calculateCart", () => {
  const inventory = [
    { id: 1, name: "Laptop", price: 800, stock: 5 },
    { id: 2, name: "Mouse", price: 20, stock: 10 },
    { id: 3, name: "Keyboard", price: 50, stock: 5 },
  ];

  test("debe calcular el total correctamente sin descuento", () => {
    const cart = [
      { productId: 1, quantity: 1 },
      { productId: 2, quantity: 2 },
    ];
    const result = calculateCart(cart, inventory);
    expect(result.total).toBe(840);
    expect(result.subtotal).toBe(840);
    expect(result.discount).toBe(0);
    expect(result.errors).toHaveLength(0);
  });

  test("debe aplicar un 10% de descuento cuando el total es mayor a 1000", () => {
    const cart = [{ productId: 1, quantity: 2 }];
    const result = calculateCart(cart, inventory);
    expect(result.subtotal).toBe(1600);
    expect(result.discount).toBe(160);
    expect(result.total).toBe(1440);
    expect(result.errors).toHaveLength(0);
  });

  test("debe devolver error por stock insuficiente", () => {
    const cart = [{ productId: 2, quantity: 20 }];
    const result = calculateCart(cart, inventory);
    expect(result.errors).toContain(
      "Stock insuficiente para el producto Mouse"
    );
    expect(result.total).toBe(0);
  });

  test("debe devolver error por ID de producto inválido", () => {
    const cart = [{ productId: 999, quantity: 1 }];
    const result = calculateCart(cart, inventory);
    expect(result.errors).toContain("Producto con ID 999 no encontrado");
  });

  test("debe lanzar error si las entradas no son arreglos", () => {
    expect(() => calculateCart("invalid", [])).toThrow(
      "Entrada inválida: el carrito y el inventario deben ser arreglos"
    );
  });

  test("debe manejar un carrito vacío", () => {
    const result = calculateCart([], inventory);
    expect(result.total).toBe(0);
    expect(result.errors).toHaveLength(0);
  });
});
