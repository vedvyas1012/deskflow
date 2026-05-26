import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5001",
  headers: { "Content-Type": "application/json" },
});

export function fetchTickets(params = {}) {
  return api.get("/tickets", { params });
}

export function fetchStats() {
  return api.get("/tickets/stats");
}

export function createTicket(data) {
  return api.post("/tickets", data);
}

export function updateTicket(id, data) {
  return api.patch(`/tickets/${id}`, data);
}

export function deleteTicket(id) {
  return api.delete(`/tickets/${id}`);
}
