import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:8080",
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

//Attach token automatically
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

//global error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.log("API Error: ", error.response?.data);
    return Promise.reject(error);
  }
);

export default apiClient;
