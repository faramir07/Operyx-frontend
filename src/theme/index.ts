/**
 * Sistema de tema centralizado
 * Exporta todos los tokens de diseño para uso en la aplicación
 */

export * from './colors';
export * from './spacing';
export * from './typography';
export * from './breakpoints';
export * from './shadows';

import { colors } from './colors';
import { spacing, spacingValues } from './spacing';
import { typography } from './typography';
import { breakpoints } from './breakpoints';
import { shadows } from './shadows';

export const theme = {
  colors,
  spacing,
  spacingValues,
  typography,
  breakpoints,
  shadows,
} as const;

export type Theme = typeof theme;
