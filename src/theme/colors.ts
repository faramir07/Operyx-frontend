/**
 * Paleta de colores del sistema Operyx
 * Colores primarios: Anaranjado y Azul oscuro
 */

export const colors = {
  primary: {
    orange: '#FF6B35',
    blue: '#1A365D',
  },
  secondary: {
    blueLight: '#4299E1',
    orangeLight: '#FED7AA',
  },
  gray: {
    dark: '#2D3748',
    medium: '#718096',
    light: '#EDF2F7',
  },
  base: {
    white: '#FFFFFF',
    black: '#000000',
  },
  status: {
    success: '#48BB78',
    error: '#F56565',
    warning: '#ED8936',
    info: '#4299E1',
  },
  background: {
    primary: '#FFFFFF',
    secondary: '#EDF2F7',
    dark: '#1A365D',
  },
  text: {
    primary: '#2D3748',
    secondary: '#718096',
    inverse: '#FFFFFF',
    disabled: '#A0AEC0',
  },
} as const;

export type ColorKey = keyof typeof colors;
