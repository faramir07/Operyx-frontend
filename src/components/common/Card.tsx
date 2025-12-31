import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { colors } from '../../theme/colors';
import { spacing, spacingValues } from '../../theme/spacing';
import { shadows, ShadowVariant } from '../../theme/shadows';

interface CardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  padding?: number;
  shadow?: ShadowVariant | false;
  backgroundColor?: string;
}

/**
 * Tarjeta base con tema
 * Componente de contenedor con estilo consistente, sombras y padding
 */
export const Card: React.FC<CardProps> = ({
  children,
  style,
  padding = spacingValues.md,
  shadow = 'md',
  backgroundColor = colors.base.white,
}) => {
  const cardStyle: ViewStyle = {
    backgroundColor,
    borderRadius: 8,
    padding,
    ...(shadow ? shadows[shadow] : {}),
    ...style,
  };

  return <View style={cardStyle}>{children}</View>;
};
