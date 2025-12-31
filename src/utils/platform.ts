import { Platform } from 'react-native';

export type PlatformType = 'ios' | 'android' | 'web';

/**
 * Obtener el tipo de plataforma actual
 */
export const getPlatform = (): PlatformType => {
  if (Platform.OS === 'web') return 'web';
  if (Platform.OS === 'ios') return 'ios';
  return 'android';
};

/**
 * Verificar si es web
 */
export const isWeb = (): boolean => Platform.OS === 'web';

/**
 * Verificar si es nativo (iOS o Android)
 */
export const isNative = (): boolean => Platform.OS !== 'web';

/**
 * Verificar si es iOS
 */
export const isIOS = (): boolean => Platform.OS === 'ios';

/**
 * Verificar si es Android
 */
export const isAndroid = (): boolean => Platform.OS === 'android';
