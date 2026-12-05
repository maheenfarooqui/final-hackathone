import { api } from "../lib/api";

export const chatService = {
  // messages: [{ role: "user" | "assistant", content: "..." }]
  // Login ho to token khud header mein jata hai (api.js), backend isi se user pehchanta hai
  async send(messages) {
    const { data } = await api.post("/api/chat", { messages }, { timeout: 60000 });
    return data.reply;
  },
};
