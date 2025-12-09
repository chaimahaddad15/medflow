import axiosInstance from './axios';

// 🔹 GET ALL USERS
export const getAllUsers = async () => {
  const response = await axiosInstance.get('/');
  console.log("RAW USERS RESPONSE:", response.data);
  return response.data;
};

// 🔹 GET USERS BY ADDED BY
export const getUsersByAddedBy = async (addedBy: string) => {
  const response = await axiosInstance.get(`/added-by/${addedBy}`);
  return response.data;
};

// 🔹 GET USER BY ID
export const getUserById = async (id: string) => {
  const response = await axiosInstance.get(`/${id}`);
  return response.data;
};

// 🔹 CREATE USER
export const createUser = async (userData: any) => {
  const response = await axiosInstance.post('/', userData);
  return response.data;
};

// 🔹 UPDATE USER
export const updateUser = async (id: string, userData: any) => {
  const response = await axiosInstance.patch(`/${id}`, userData);
  return response.data;
};

// 🔹 DELETE USER
export const deleteUser = async (id: string) => {
  const response = await axiosInstance.delete(`/${id}`);
  return response.data;
};
