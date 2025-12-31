import { useState, useEffect } from 'react';
import { Platform, Dimensions, ScaledSize } from 'react-native';
import {
  breakpoints,
  getBreakpoint,
  BreakpointKey,
} from '../theme/breakpoints';

export type PlatformType = 'web' | 'ios' | 'android';
export type ScreenSize = 'mobile' | 'tablet' | 'desktop' | 'wide';

interface UseResponsiveReturn {
  platform: PlatformType;
  screenWidth: number;
  screenHeight: number;
  breakpoint: BreakpointKey;
  isWeb: boolean;
  isNative: boolean;
  isIOS: boolean;
  isAndroid: boolean;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isWide: boolean;
}

/**
 * Hook para detectar plataforma y tamaño de pantalla
 * Útil para aplicar estilos condicionales según el dispositivo
 */
export const useResponsive = (): UseResponsiveReturn => {
  const [dimensions, setDimensions] = useState<ScaledSize>(
    Dimensions.get('window'),
  );

  useEffect(() => {
    const subscription = Dimensions.addEventListener('change', ({ window }) => {
      setDimensions(window);
    });

    return () => subscription?.remove();
  }, []);

  const platform: PlatformType =
    Platform.OS === 'web' ? 'web' : Platform.OS === 'ios' ? 'ios' : 'android';

  const screenWidth = dimensions.width;
  const screenHeight = dimensions.height;
  const breakpoint = getBreakpoint(screenWidth);

  return {
    platform,
    screenWidth,
    screenHeight,
    breakpoint,
    isWeb: platform === 'web',
    isNative: platform !== 'web',
    isIOS: platform === 'ios',
    isAndroid: platform === 'android',
    isMobile: breakpoint === 'mobile',
    isTablet: breakpoint === 'tablet',
    isDesktop: breakpoint === 'desktop',
    isWide: breakpoint === 'wide',
  };
};
