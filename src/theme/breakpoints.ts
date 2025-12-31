/**
 * Breakpoints para diseño responsive
 * Valores en píxeles para media queries (web)
 */

export const breakpoints = {
  mobile: 0,
  tablet: 768,
  desktop: 1024,
  wide: 1280,
} as const;

export type BreakpointKey = keyof typeof breakpoints;

/**
 * Helper para verificar si un ancho está dentro de un breakpoint
 */
export const isBreakpoint = (
  width: number,
  breakpoint: BreakpointKey,
): boolean => {
  const breakpointValue = breakpoints[breakpoint];
  const nextBreakpoint =
    breakpoint === 'mobile'
      ? breakpoints.tablet
      : breakpoint === 'tablet'
        ? breakpoints.desktop
        : breakpoint === 'desktop'
          ? breakpoints.wide
          : Infinity;

  return width >= breakpointValue && width < nextBreakpoint;
};

/**
 * Helper para obtener el breakpoint actual según el ancho
 */
export const getBreakpoint = (width: number): BreakpointKey => {
  if (width >= breakpoints.wide) return 'wide';
  if (width >= breakpoints.desktop) return 'desktop';
  if (width >= breakpoints.tablet) return 'tablet';
  return 'mobile';
};
