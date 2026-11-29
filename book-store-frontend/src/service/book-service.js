import axiosInstances from "./axios";

// Login API
export const getApi = async (signal) => {
  const response = await axiosInstances.get("/book/all", {signal:signal});
  return response.data;
};