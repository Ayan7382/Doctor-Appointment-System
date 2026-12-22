import api from "./api";

export const submitContactForm = async (payload) => {
  const { data } = await api.post("/contact", payload);
  return data.message;
};

// --- Admin helpers ---

export const getContactMessages = async () => {
  const { data } = await api.get("/contact");
  return data.messages;
};

export const updateContactMessageStatus = async (id, status) => {
  const { data } = await api.patch(`/contact/${id}/status`, { status });
  return data.contactMessage;
};
