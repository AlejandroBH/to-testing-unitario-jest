// functions/shoppingCart.js

// Calcula el total del carrito, valida stock y aplica descuentos.
function calculateCart(cart, inventory) {
  if (!Array.isArray(cart) || !Array.isArray(inventory)) {
    throw new Error(
      "Entrada inválida: el carrito y el inventario deben ser arreglos"
    );
  }

  let subtotal = 0;
  const errors = [];

  cart.forEach((item) => {
    const product = inventory.find((p) => p.id === item.productId);

    if (!product) {
      errors.push(`Producto con ID ${item.productId} no encontrado`);
      return;
    }

    if (item.quantity > product.stock) {
      errors.push(`Stock insuficiente para el producto ${product.name}`);
      return;
    }

    if (item.quantity < 0) {
      errors.push(`Cantidad inválida para el producto ${product.name}`);
      return;
    }

    subtotal += product.price * item.quantity;
  });

  let discount = 0;
  if (subtotal > 1000) {
    discount = subtotal * 0.1;
  }

  const total = subtotal - discount;

  return {
    subtotal,
    discount,
    total,
    errors,
  };
}

module.exports = { calculateCart };
