import api from "./axios";

export const matchApi = {
  list: (tournamentId) =>
    api.get(`/matches/tournament/${tournamentId}`),
  create: (data) => api.post("/matches", data)
};
