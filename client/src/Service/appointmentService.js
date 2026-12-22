import api from "./api";

export const createAppointment = async ({ doctorId, date, timeSlot, reason }) => {
  const { data } = await api.post("/appointments", { doctorId, date, timeSlot, reason });
  return data.appointment;
};

export const getMyAppointments = async () => {
  const { data } = await api.get("/appointments/me");
  return data.appointments;
};

export const cancelAppointment = async (id) => {
  const { data } = await api.patch(`/appointments/${id}/cancel`);
  return data.appointment;
};

// --- Doctor-panel / Admin helpers ---

export const getDoctorAppointments = async (doctorId) => {
  const { data } = await api.get(`/appointments/doctor/${doctorId}`);
  return data.appointments;
};

export const getAllAppointments = async () => {
  const { data } = await api.get("/appointments");
  return data.appointments;
};

export const updateAppointmentStatus = async (id, status) => {
  const { data } = await api.patch(`/appointments/${id}/status`, { status });
  return data.appointment;
};
