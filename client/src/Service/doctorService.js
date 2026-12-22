import api from "./api";

export const getDoctors = async ({ search, department } = {}) => {
  const { data } = await api.get("/doctors", { params: { search, department } });
  return data.doctors;
};

export const getDoctorById = async (id) => {
  const { data } = await api.get(`/doctors/${id}`);
  return data.doctor;
};

export const getAvailableSlots = async (doctorId, date) => {
  const { data } = await api.get(`/doctors/${doctorId}/available-slots`, {
    params: { date },
  });
  return data.slots;
};

export const addDoctorReview = async (doctorId, payload) => {
  const { data } = await api.post(`/doctors/${doctorId}/reviews`, payload);
  return data.doctor;
};

// --- Doctor-panel (self-service) helpers ---

export const getMyDoctorProfile = async () => {
  const { data } = await api.get("/doctors/mine/profile");
  return data.doctor;
};

export const updateDoctorProfile = async (doctorId, payload) => {
  const { data } = await api.put(`/doctors/${doctorId}`, payload);
  return data.doctor;
};

// --- Admin helpers ---

export const createDoctorProfile = async (payload) => {
  const { data } = await api.post("/doctors", payload);
  return data.doctor;
};

export const deleteDoctorProfile = async (doctorId) => {
  const { data } = await api.delete(`/doctors/${doctorId}`);
  return data;
};
