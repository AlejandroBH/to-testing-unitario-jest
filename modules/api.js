// api.js - módulo a mockear
const api = {
  getUser: (id) => fetch(`/api/users/${id}`).then((r) => r.json()),
  saveUser: (user) =>
    fetch("/api/users", {
      method: "POST",
      body: JSON.stringify(user),
    }).then((r) => r.json()),
};

module.exports = api;
