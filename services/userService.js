// userService.js - código que usa la API
const api = require("../modules/api");

async function getUserName(id) {
  const user = await api.getUser(id);
  return user.name;
}

module.exports = getUserName;
