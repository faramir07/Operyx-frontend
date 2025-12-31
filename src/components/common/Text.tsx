import React from 'react';
import { Text as RNText, StyleSheet, TextProps, TextStyle } from 'react-native';
import { typography, TypographyVariant } from '../../theme/typography';
import { colors } from '../../theme/colors';

interface TextComponentProps extends TextProps {
  variant?: TypographyVariant;
  color?: string;
  style?: TextStyle;
}

/**
 * Componente de texto tipado
 * Aplica estilos tipográficos del tema según la variante
 */
export const Text: React.FC<TextComponentProps> = ({
  variant = 'body',
  color,
  style,
  children,
  ...textProps
}) => {
  const textStyle: TextStyle = {
    ...typography[variant],
    color: color || colors.text.primary,
    ...style,
  };

  return (
    <RNText style={textStyle} {...textProps}>
      {children}
    </RNText>
  );
};
