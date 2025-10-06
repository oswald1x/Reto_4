// frontend/src/services/api.ts
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

// IP de tu PC en la misma red Wi-Fi:
const LAN = "http://192.168.68.104:4000";

const baseURL =
  Platform.OS === "web"
    ? "http://127.0.0.1:4000"   // Web (navegador en tu PC)
    : LAN;                      // iOS/Android en Expo Go (dispositivo físico)

export const api = axios.create({ baseURL });

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
