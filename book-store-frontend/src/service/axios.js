import axios from "axios";

const apiUrl = import.meta.env.VITE_API_URL;

const axiosInstance = axios.create({
  baseURL: apiUrl,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor

axiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = sessionStorage.getItem("accessToken");

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {

    console.log('error :', error);

    if (error.response) {

      const status = error.response.status;

      switch (status) {
        case 400:
          console.error("Bad Request");
          break;

        case 401:
          console.error("Unauthorized. Please login.");
          break;

        case 403:
          console.error("Access Denied");
          break;

        case 404:
          console.error("Resource Not Found");
          break;

        case 500:
          console.error("Internal Server Error");
          break;

        default:
          console.error("Something went wrong");
      }

    } else if (error.request) {
      console.error("Server is not responding");
    } else {
      console.error(error.message);
    }

    return Promise.reject(error);
  }
);


export default axiosInstance;
