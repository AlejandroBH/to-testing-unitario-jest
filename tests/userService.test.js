// userService.test.js
const api = require("../modules/api");
const getUserName = require("../services/userService");

// Mock del módulo api
jest.mock("../modules/api");

describe("getUserName", () => {
  test("retorna nombre del usuario", async () => {
    // Arrange: Configurar mock
    api.getUser.mockResolvedValue({ id: 1, name: "Juan" });

    // Act
    const result = await getUserName(1);

    // Assert
    expect(result).toBe("Juan");
    expect(api.getUser).toHaveBeenCalledWith(1);
  });
});
