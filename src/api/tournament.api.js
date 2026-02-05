import api from "./axios";

export const tournamentApi = {
  list: () => api.get("/tournaments"),
  create: (data) => api.post("/tournaments", data),
  get: (id) => api.get(`/tournaments/${id}`),
};
