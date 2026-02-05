import api from "./axios";

export const teamApi = {
  list: (tournamentId) => api.get(`/teams/tournament/${tournamentId}`),
  create: (formData) =>
    api.post("/teams", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }),

  /* ================= UPDATE ================= */
  update: (teamId, formData) =>
    api.put(`/teams/${teamId}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }),
  remove: (id) => api.delete(`/teams/${id}`),
};
