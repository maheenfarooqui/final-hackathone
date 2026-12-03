import { api } from "../lib/api";

export const cartService = {
  async get() {
    const { data } = await api.get("/api/cart");
    return data.cart;
  },
  async add(productId, quantity = 1) {
    const { data } = await api.post("/api/cart/create", { productId, quantity });
    return data.cart;
  },
  async setQuantity(productId, quantity) {
    const { data } = await api.put(`/api/cart/edit/${productId}`, { quantity });
    return data.cart;
  },
  async remove(productId) {
    const { data } = await api.delete(`/api/cart/delete/${productId}`);
    return data.cart;
  },
};
