import api from "./axios";

export const groupApi = {
  list: (tournamentId) => api.get(`/groups/${tournamentId}`),
  create: (data) => api.post("/groups", data)
};
