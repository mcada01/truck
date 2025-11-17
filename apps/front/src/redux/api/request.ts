import axios, {AxiosInstance} from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { REACT_APP_API_BASE_URL } from '@env';

const axiosInstance: AxiosInstance = axios.create({
  baseURL: REACT_APP_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

axiosInstance.interceptors.request.use(
  async (config) => {
    try {
      // await AsyncStorage.removeItem("access_token");
      const accessToken = await AsyncStorage.getItem('access_token');
        console.log('TOKEN ACTUAL:', accessToken);
      if (accessToken) {
        config.headers['Authorization'] = `Bearer ${accessToken}`;
      }
      console.log("HEADERS QUE ENVÍA AXIOS:", config.headers);
    } catch (error) {
      console.error('Error al obtener el token:', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosInstance;