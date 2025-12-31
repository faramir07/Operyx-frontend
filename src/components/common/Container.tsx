import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useResponsive } from '../../hooks/useResponsive';
import { spacing, spacingValues } from '../../theme/spacing';
import { colors } from '../../theme/colors';

interface ContainerProps {
  children: React.ReactNode;
  style?: ViewStyle;
  maxWidth?: number;
  padding?: number;
  backgroundColor?: string;
  safeArea?: boolean;
}

/**
 * Contenedor responsive
 * - En web: aplica max-width según breakpoint
 * - En móvil: full-width con padding lateral
 * - Opcionalmente usa SafeAreaView en mobile
 */
export const Container: React.FC<ContainerProps> = ({
  children,
  style,
  maxWidth,
  padding = spacingValues.md,
  backgroundColor = colors.background.primary,
  safeArea = false,
}) => {
  const { isWeb, isMobile, isTablet, isDesktop, isWide } = useResponsive();

  // Determinar max-width si no se especifica
  let containerMaxWidth: number | undefined = maxWidth;
  if (!containerMaxWidth && isWeb) {
    if (isWide) containerMaxWidth = 1280;
    else if (isDesktop) containerMaxWidth = 1024;
    else if (isTablet) containerMaxWidth = 768;
    else containerMaxWidth = undefined; // Full width en mobile
  }

  const containerStyle: ViewStyle = {
    flex: 1,
    backgroundColor,
    paddingHorizontal: padding,
    ...(isWeb && containerMaxWidth
      ? {
          maxWidth: containerMaxWidth,
          width: '100%',
          alignSelf: 'center',
        }
      : {}),
    ...style,
  };

  const content = <View style={containerStyle}>{children}</View>;

  if (safeArea && !isWeb) {
    return <SafeAreaView style={styles.safeArea}>{content}</SafeAreaView>;
  }

  return content;
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
});
