import React from 'react';
import { TouchableOpacity, StyleSheet, ViewStyle, View } from 'react-native';
import { Card } from './Card';
import { Text } from './Text';
import { colors } from '../../theme/colors';
import { spacingValues } from '../../theme/spacing';
import { useResponsive } from '../../hooks/useResponsive';

interface FeatureButtonProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  onPress: () => void;
  style?: ViewStyle;
}

/**
 * Componente FeatureButton
 * Botón para acceder a las funcionalidades del sistema
 * Usa Card con sombra, texto centrado y feedback visual
 */
export const FeatureButton: React.FC<FeatureButtonProps> = ({
  title,
  description,
  icon,
  onPress,
  style,
}) => {
  const { isMobile } = useResponsive();

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={[styles.button, style]}
    >
      <Card
        padding={isMobile ? spacingValues.lg : spacingValues['2xl']}
        style={styles.card}
        shadow="lg"
      >
        {icon && <View style={styles.iconContainer}>{icon}</View>}
        <Text variant="h3" style={styles.title}>
          {title}
        </Text>
        {description && (
          <Text variant="caption" style={styles.description}>
            {description}
          </Text>
        )}
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    margin: 1,
  },
  card: {
    alignItems: 'center',
    width: 'auto',
    height: 110,
    margin: 5,
    alignContent: 'center',
    justifyContent: 'center',
    padding: 2,
  },
  iconContainer: {
    marginBottom: spacingValues.sm,
  },
  title: {
    textAlign: 'center',
    textTransform: 'uppercase',
    color: colors.primary.blue,
    marginBottom: spacingValues.xs,
  },
  description: {
    textAlign: 'center',
    color: colors.text.secondary,
  },
});
