// Tests para código asíncrono
const fetchUserData = require("../functions/fetchUserData");

describe("fetchUserData", () => {
  test("retorna datos de usuario correctamente", async () => {
    // Mock de fetch global
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ id: 1, name: "Juan" }),
      })
    );

    const result = await fetchUserData(1);

    expect(result).toEqual({ id: 1, name: "Juan" });
    expect(fetch).toHaveBeenCalledWith("/api/users/1");
  });

  test("lanza error para usuario no encontrado", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: false,
      })
    );

    await expect(fetchUserData(999)).rejects.toThrow("Usuario no encontrado");
  });
});
