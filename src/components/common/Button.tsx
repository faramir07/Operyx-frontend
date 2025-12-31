import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from 'react-native';
import { colors } from '../../theme/colors';
import { spacingValues } from '../../theme/spacing';
import { typography } from '../../theme/typography';

export type ButtonVariant = 'primary' | 'secondary' | 'outline';
export type ButtonSize = 'small' | 'medium' | 'large';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

/**
 * Botón con variantes del tema
 * - primary: Fondo anaranjado
 * - secondary: Fondo azul oscuro
 * - outline: Borde sin fondo
 */
export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  style,
  textStyle,
}) => {
  const isDisabled = disabled || loading;

  // Estilos de variante
  const variantStyles = {
    primary: {
      backgroundColor: colors.primary.orange,
      borderWidth: 0,
      borderColor: 'transparent',
    },
    secondary: {
      backgroundColor: colors.primary.blue,
      borderWidth: 0,
      borderColor: 'transparent',
    },
    outline: {
      backgroundColor: 'transparent',
      borderWidth: 2,
      borderColor: colors.primary.orange,
    },
  };

  // Tamaños
  const sizeStyles = {
    small: {
      paddingVertical: spacingValues.xs,
      paddingHorizontal: spacingValues.md,
      minHeight: 32,
    },
    medium: {
      paddingVertical: spacingValues.sm,
      paddingHorizontal: spacingValues.lg,
      minHeight: 44,
    },
    large: {
      paddingVertical: spacingValues.md,
      paddingHorizontal: spacingValues.xl,
      minHeight: 52,
    },
  };

  // Colores de texto según variante
  const textColor = {
    primary: colors.base.white,
    secondary: colors.base.white,
    outline: colors.primary.orange,
  };

  const buttonStyle: ViewStyle = {
    ...variantStyles[variant],
    ...sizeStyles[size],
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    opacity: isDisabled ? 0.5 : 1,
    ...style,
  };

  const buttonTextStyle: TextStyle = {
    ...typography.body,
    fontWeight: typography.body.fontWeight,
    color: textColor[variant],
    ...textStyle,
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      style={buttonStyle}
      activeOpacity={0.7}
    >
      {loading && (
        <ActivityIndicator
          size="small"
          color={textColor[variant]}
          style={styles.loader}
        />
      )}
      <Text style={buttonTextStyle}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  loader: {
    marginRight: spacingValues.xs,
  },
});
