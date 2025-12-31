/**
 * Sistema de espaciado consistente
 * Valores en píxeles para usar en padding, margin, gaps, etc.
 */

export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  7: 32,
  8: 40,
  9: 48,
  10: 64,
} as const;

export type SpacingKey = keyof typeof spacing;

/**
 * Helper para obtener valores de espaciado
 */
export const getSpacing = (key: SpacingKey): number => spacing[key];

/**
 * Valores de espaciado comúnmente usados
 */
export const spacingValues = {
  xs: spacing[1], // 4
  sm: spacing[2], // 8
  md: spacing[4], // 16
  lg: spacing[6], // 24
  xl: spacing[7], // 32
  '2xl': spacing[9], // 48
  '3xl': spacing[10], // 64
} as const;
