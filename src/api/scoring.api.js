import api from "./axios";

export const scoringApi = {
  addBall: (data) => api.post("/scoring/ball", data),
  undo: (inningsId) => api.post("/scoring/undo", { inningsId })
};
