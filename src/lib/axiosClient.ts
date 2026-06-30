import axios from "axios";

const axiosClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosClient.interceptors.request.use(
  (config) => {
    // Ví dụ:
    // const token = Cookies.get("accessToken");
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }

    return config;
  },
  (error) => Promise.reject(error),
);

axiosClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    // Xử lý lỗi chung
    if (error.response?.status === 401) {
      // TODO: Logout hoặc refresh token
    }

    return Promise.reject(error);
  },
);

export default axiosClient;
