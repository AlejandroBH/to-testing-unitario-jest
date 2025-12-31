const sumar = require("../functions/sumar");

// 1. RED: Test falla inicialmente
test("suma dos números correctamente", () => {
  expect(sumar(2, 3)).toBe(5);
});
