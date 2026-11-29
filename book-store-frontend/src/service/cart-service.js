import axiosInstances from "./axios";

// Login API
export const saveApi = async (data) => {
  const response = await axiosInstances.post("/cart/add", data);
  return response.data;
};