import { api } from "../lib/api";

export const contactService = {
  async send(payload) {
    const { data } = await api.post("/api/contact", payload);
    return data;
  },
  async all() {
    const { data } = await api.get("/api/contact");
    return data.contacts;
  },
  async updateStatus(id, status) {
    const { data } = await api.patch(`/api/contact/${id}/status`, { status });
    return data.contact;
  },
};
