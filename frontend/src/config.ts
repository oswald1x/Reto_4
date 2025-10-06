// Cambia por tu IP local si pruebas en emulador/dispositivo real.
// Web (npm run web):           http://localhost:4000
// Android Emulator (AVD):      http://10.0.2.2:4000
// iOS Simulator (Mac):         http://127.0.0.1:4000

import { Platform } from "react-native";

// Dispositivo físico:          http://IP_DE_TU_PC:4000
export const API_URL =
  Platform.OS === "android" ? "http://10.0.2.2:4000" : "http://localhost:4000";
