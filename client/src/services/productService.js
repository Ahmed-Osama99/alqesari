import api from "./api";

const toFormData = (data) => {
  const formData = new FormData();
  Object.keys(data).forEach((key) => {
    if (key === "images") {
      data.images.forEach((img) => {
        if (img instanceof File) formData.append("images", img);
      });
    } else if (key === "specifications") {
      formData.append("specifications", JSON.stringify(data.specifications));
    } else if (data[key] !== null && data[key] !== undefined) {
      formData.append(key, data[key]);
    }
  });
  return formData;
};

export const productService = {
  getAll: (params) => api.get("/products/", { params }),
  getFeatured: () => api.get("/products/featured"),
  getBySlug: (slug) => api.get(`/products/${slug}`),
  getProduct: (id) => api.get(`/products/${id}`),
  create: (data) => api.post("/products/", toFormData(data)),
  update: (id, data) => api.put(`/products/${id}`, toFormData(data)),
  delete: (id) => api.delete(`/products/${id}`),
  toggleStock: (id) => api.patch(`/products/${id}/toggle-stock`),
  toggleFeatured: (id) => api.patch(`/products/${id}/toggle-featured`),
};

export const getProducts = (params) => productService.getAll(params);
export const getFeaturedProducts = () => productService.getFeatured();
export const getProduct = (id) => productService.getProduct(id);
export const createProduct = (data) => productService.create(data);
export const updateProduct = (id, data) => productService.update(id, data);
export const deleteProduct = (id) => productService.delete(id);
export const toggleStock = (id) => productService.toggleStock(id);
export const toggleFeatured = (id) => productService.toggleFeatured(id);
