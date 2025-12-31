/**
 * Sistema de sombras
 * Diferentes niveles de elevación para mobile y web
 */

import { Platform } from 'react-native';

/**
 * Sombras para iOS (más suaves, nativas)
 */
const iosShadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
  },
};

/**
 * Sombras para Android (elevation)
 */
const androidShadows = {
  sm: {
    elevation: 2,
  },
  md: {
    elevation: 4,
  },
  lg: {
    elevation: 8,
  },
};

/**
 * Sombras para Web (box-shadow CSS)
 */
const webShadows = {
  sm: {
    shadowColor: 'rgba(0, 0, 0, 0.05)',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 1,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: 'rgba(0, 0, 0, 0.1)',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 4,
  },
  lg: {
    shadowColor: 'rgba(0, 0, 0, 0.15)',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 8,
  },
};

export type ShadowVariant = 'sm' | 'md' | 'lg';

/**
 * Obtener sombra según plataforma
 */
export const getShadow = (variant: ShadowVariant = 'md') => {
  if (Platform.OS === 'ios') {
    return iosShadows[variant];
  }
  if (Platform.OS === 'android') {
    return androidShadows[variant];
  }
  // Web
  return webShadows[variant];
};

/**
 * Sombras predefinidas (usar directamente en estilos)
 */
export const shadows = {
  sm: getShadow('sm'),
  md: getShadow('md'),
  lg: getShadow('lg'),
};
