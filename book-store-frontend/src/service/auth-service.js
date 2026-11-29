import axiosInstances from "./axios";

// Login API
export const loginApi = async (data) => {
  return await axiosInstances.post("/auth/login", data);
};

export const registerApi = async (data) => {
  return await axiosInstances.post("/auth/signin", data);
};