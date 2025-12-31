import React from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TextInputProps,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { colors } from '../../theme/colors';
import { spacingValues } from '../../theme/spacing';
import { typography } from '../../theme/typography';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  labelStyle?: TextStyle;
  errorStyle?: TextStyle;
}

/**
 * Input responsive básico
 * Componente de entrada de texto con label, error y estilo consistente
 */
export const Input: React.FC<InputProps> = ({
  label,
  error,
  containerStyle,
  inputStyle,
  labelStyle,
  errorStyle,
  placeholderTextColor = colors.text.secondary,
  ...textInputProps
}) => {
  const inputContainerStyle: ViewStyle = {
    borderWidth: 1,
    borderColor: error ? colors.status.error : colors.gray.light,
    borderRadius: 8,
    paddingHorizontal: spacingValues.md,
    paddingVertical: spacingValues.sm,
    backgroundColor: colors.base.white,
    ...(error ? { borderColor: colors.status.error } : {}),
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={[styles.label, labelStyle]}>{label}</Text>}
      <TextInput
        style={[styles.input, inputContainerStyle, inputStyle]}
        placeholderTextColor={placeholderTextColor}
        {...textInputProps}
      />
      {error && <Text style={[styles.error, errorStyle]}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: spacingValues.md,
  },
  label: {
    ...typography.caption,
    color: colors.text.primary,
    marginBottom: spacingValues.xs,
    fontWeight: typography.h3.fontWeight,
  },
  input: {
    ...typography.body,
    color: colors.text.primary,
    minHeight: 44,
  },
  error: {
    ...typography.small,
    color: colors.status.error,
    marginTop: spacingValues.xs,
  },
});
