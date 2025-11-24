import apiClient from "./apiClient";

const userService = {
  getProfile: apiClient.get("/user/profile"),
  updateProfile: (data) => apiClient.put("/user/update", data),
};

export default userService;
