import api from "./api";

export const brandService = {
  getAll: () => api.get("/brands/"),
  getAllAdmin: () => api.get("/brands/all"),
  create: (data) => {
    const formData = new FormData();
    Object.keys(data).forEach((key) => {
      if (key === "logo" && data[key]) {
        formData.append("logo", data[key]);
      } else {
        formData.append(key, data[key]);
      }
    });
    return api.post("/brands/", formData);
  },
  update: (id, data) => {
    const formData = new FormData();
    Object.keys(data).forEach((key) => {
      if (key === "logo" && data[key]) {
        formData.append("logo", data[key]);
      } else {
        formData.append(key, data[key]);
      }
    });
    return api.put(`/brands/${id}`, formData);
  },
  delete: (id) => api.delete(`/brands/${id}`),
  toggle: (id) => api.patch(`/brands/${id}/toggle`),
};

export const getBrands = (params) => brandService.getAll(params);
export const getAllBrands = (params) => brandService.getAll(params);
export const createBrand = (data) => brandService.create(data);
export const updateBrand = (id, data) => brandService.update(id, data);
export const deleteBrand = (id) => brandService.delete(id);
export const toggleBrand = (id) => brandService.toggle(id);
