import api from "./api";

export const getUsers = async ({ role } = {}) => {
  const { data } = await api.get("/users", { params: { role } });
  return data.users;
};

export const updateUserRole = async (userId, role) => {
  const { data } = await api.patch(`/users/${userId}/role`, { role });
  return data.user;
};

export const deleteUser = async (userId) => {
  const { data } = await api.delete(`/users/${userId}`);
  return data;
};
