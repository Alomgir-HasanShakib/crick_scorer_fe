// src/api/player.api.js
import api from "./axios";

export const playerApi = {
  list: (teamId) => api.get(`/players/team/${teamId}`),

  create: (formData) =>
    api.post("/players", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),

  update: (id, formData) =>
    api.put(`/players/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),

  remove: (id) => api.delete(`/players/${id}`),
};
