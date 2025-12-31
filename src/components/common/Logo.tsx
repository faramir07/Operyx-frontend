import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { useResponsive } from '../../hooks/useResponsive';
import { spacingValues } from '../../theme/spacing';

interface LogoProps {
  size?: number;
}

/**
 * Componente Logo
 * Muestra el logo de la aplicación de forma responsive
 */
export const Logo: React.FC<LogoProps> = ({ size }) => {
  const { isWeb, isMobile } = useResponsive();

  // Tamaño responsive
  const logoSize = size || (isWeb ? 120 : isMobile ? 100 : 140);

  return (
    <View style={styles.container}>
      <Image
        source={require('../../../assets/as.png')}
        style={[styles.logo, { width: logoSize, height: logoSize }]}
        resizeMode="contain"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacingValues.lg,
  },
  logo: {
    borderRadius: 8,
  },
});
