import axiosInstance from './axios';

// 🔹 GET ALL USERS
export const getAllUsers = async () => {
  const response = await axiosInstance.get('/api/users');
  console.log("RAW USERS RESPONSE:", response.data);
  return response.data;
};

// 🔹 GET USERS BY ADDED BY
export const getUsersByAddedBy = async (addedBy: string) => {
  const response = await axiosInstance.get(`/api/users/added-by/${addedBy}`);
  return response.data;
};

// 🔹 GET USER BY ID
export const getUserById = async (id: string) => {
  const response = await axiosInstance.get(`/api/users/${id}`);
  return response.data;
};

// 🔹 CREATE USER
export const createUser = async (userData: any) => {
  const response = await axiosInstance.post('/api/users', userData);
  return response.data;
};

// 🔹 UPDATE USER
export const updateUser = async (id: string, userData: any) => {
  const response = await axiosInstance.patch(`/api/users/${id}`, userData);
  return response.data;
};

// 🔹 DELETE USER
export const deleteUser = async (id: string) => {
  const response = await axiosInstance.delete(`/api/users/${id}`);
  return response.data;
};
