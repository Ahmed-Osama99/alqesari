import api from "./api";

export const adminService = {
  login: (email, password) => api.post("/auth/login", { email, password }),
  getMe: () => api.get("/auth/me"),
  changePassword: (data) => api.put("/auth/change-password", data),
  getAll: () => api.get("/admins/"),
  create: (data) => api.post("/admins/", data),
  toggle: (id) => api.patch(`/admins/${id}/toggle`),
  delete: (id) => api.delete(`/admins/${id}`),
};

export const login = (email, password) => adminService.login(email, password);
export const getMe = () => adminService.getMe();
export const changePassword = (currentPassword, newPassword) => adminService.changePassword({ currentPassword, newPassword });
export const getAdmins = () => adminService.getAll();
export const createAdmin = (data) => adminService.create(data);
export const toggleAdmin = (id) => adminService.toggle(id);
export const deleteAdmin = (id) => adminService.delete(id);
