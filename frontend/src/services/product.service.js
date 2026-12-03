import { api } from "../lib/api";

export const productService = {
  async list({ q = "", page = 1, limit = 8 } = {}) {
    const { data } = await api.get("/api/products/fetch", { params: { q: q || undefined, page, limit } });
    return data; // { products, total, page, pages }
  },
  async create(formData) {
    const { data } = await api.post("/api/products/create", formData);
    return data.product;
  },
  async update(id, formData) {
    const { data } = await api.put(`/api/products/edit/${id}`, formData);
    return data.product;
  },
  async remove(id) {
    await api.delete(`/api/products/delete/${id}`);
  },
};
