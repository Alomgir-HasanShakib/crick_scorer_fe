export const isAuthenticated = () => {
  return !!localStorage.getItem("cric_token");
};

export const logout = () => {
  localStorage.removeItem("cric_token");
  window.location.href = "/login";
};
