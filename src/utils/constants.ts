import Constants from 'expo-constants';
import { Platform } from 'react-native';

// URLs por defecto (fallback si no se configuran variables de entorno)
const DEFAULT_WEB_API_URL = 'http://localhost:3000';
const DEFAULT_MOBILE_API_URL = 'http://192.168.1.4:3000';

const getApiUrl = () => {
  const extra = Constants.expoConfig?.extra;

  // En web, usar la variable de entorno para web
  if (Platform.OS === 'web') {
    // Primero verificar variables de entorno de Expo (EXPO_PUBLIC_*)
    if (process.env.EXPO_PUBLIC_API_URL_WEB) {
      return process.env.EXPO_PUBLIC_API_URL_WEB;
    }
    // Luego verificar el campo extra de app.json
    if (extra?.apiUrlWeb) {
      return extra.apiUrlWeb as string;
    }
    // Fallback al valor por defecto
    return DEFAULT_WEB_API_URL;
  }

  // En móvil, usar la variable de entorno para móvil
  // Primero verificar variables de entorno de Expo (EXPO_PUBLIC_*)
  if (process.env.EXPO_PUBLIC_API_URL_MOBILE) {
    return process.env.EXPO_PUBLIC_API_URL_MOBILE;
  }
  // Luego verificar el campo extra de app.json
  if (extra?.apiUrlMobile) {
    return extra.apiUrlMobile as string;
  }
  // Fallback al valor por defecto
  return DEFAULT_MOBILE_API_URL;
};

export const API_URL = getApiUrl();
