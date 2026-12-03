import { api } from "../lib/api";

export const orderService = {
  async create(payload) {
    const { data } = await api.post("/api/orders/create", payload);
    return data.order;
  },
  async mine() {
    const { data } = await api.get("/api/orders/my-orders");
    return data.orders;
  },
  async all() {
    const { data } = await api.get("/api/orders/admin/all");
    return data.orders;
  },
  async updateStatus(id, status) {
    const { data } = await api.patch(`/api/orders/admin/${id}/status`, { status });
    return data.order;
  },
};
