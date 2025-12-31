// Función asíncrona a testear
async function fetchUserData(userId) {
  const response = await fetch(`/api/users/${userId}`);
  if (!response.ok) {
    throw new Error("Usuario no encontrado");
  }
  return await response.json();
}

module.exports = fetchUserData;
