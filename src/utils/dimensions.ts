import { Dimensions, ScaledSize } from 'react-native';
import {
  breakpoints,
  getBreakpoint,
  BreakpointKey,
} from '../theme/breakpoints';

/**
 * Obtener dimensiones de la pantalla
 */
export const getScreenDimensions = (): ScaledSize => {
  return Dimensions.get('window');
};

/**
 * Obtener ancho de pantalla
 */
export const getScreenWidth = (): number => {
  return Dimensions.get('window').width;
};

/**
 * Obtener altura de pantalla
 */
export const getScreenHeight = (): number => {
  return Dimensions.get('window').height;
};

/**
 * Obtener breakpoint actual según el ancho de pantalla
 */
export const getCurrentBreakpoint = (): BreakpointKey => {
  return getBreakpoint(getScreenWidth());
};

/**
 * Helper para valores responsive
 * Retorna un valor diferente según el breakpoint actual
 */
export const responsiveValue = <T>(values: {
  mobile?: T;
  tablet?: T;
  desktop?: T;
  wide?: T;
  default?: T;
}): T | undefined => {
  const breakpoint = getCurrentBreakpoint();
  const width = getScreenWidth();

  // Si el ancho es mayor o igual al breakpoint wide, usar wide
  if (width >= breakpoints.wide && values.wide !== undefined) {
    return values.wide;
  }
  // Si el ancho es mayor o igual al breakpoint desktop, usar desktop
  if (width >= breakpoints.desktop && values.desktop !== undefined) {
    return values.desktop;
  }
  // Si el ancho es mayor o igual al breakpoint tablet, usar tablet
  if (width >= breakpoints.tablet && values.tablet !== undefined) {
    return values.tablet;
  }
  // Para mobile o si no hay valor específico
  return values.mobile ?? values.default;
};
