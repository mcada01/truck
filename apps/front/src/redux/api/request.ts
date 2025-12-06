import axios, { AxiosInstance } from "axios";
import { EXPO_PUBLIC_API_URL } from "@env";
import AsyncStorage from "@react-native-async-storage/async-storage";

const axiosInstance: AxiosInstance = axios.create({
    baseURL: EXPO_PUBLIC_API_URL,
    timeout: 10000,
    headers: {
    "Content-Type": "application/json",
    },
});

// 🔥 Secure interceptor
axiosInstance.interceptors.request.use(
  async (config) => {
    await AsyncStorage.clear();
    const token = await AsyncStorage.getItem("access_token");

    if (!config.headers) config.headers = {};

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    console.log("🔼 Axios request:", config.baseURL + config.url);
    return config;
  },
  (error) => Promise.reject(error)
);

// 🔥 Centralized backend error handling
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.message === "Network Error") {
      console.log("🚫 ERROR: There is no connection to the backend.");
    }

    if (error.response?.status === 401) {
      console.log("🔑 Session expired");
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
