import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  Platform,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { colors } from '../../theme/colors';
import { spacingValues } from '../../theme/spacing';
import { typography } from '../../theme/typography';

interface SelectOption {
  label: string;
  value: string | number;
}

interface SelectProps {
  label?: string;
  options: SelectOption[];
  value?: string | number;
  onValueChange: (value: string | number) => void;
  error?: string;
  containerStyle?: ViewStyle;
  pickerStyle?: ViewStyle;
  labelStyle?: TextStyle;
  errorStyle?: TextStyle;
  placeholder?: string;
  enabled?: boolean;
}

/**
 * Select/Dropdown component para React Native
 * Usa Picker nativo en iOS y Android
 */
export const Select: React.FC<SelectProps> = ({
  label,
  options,
  value,
  onValueChange,
  error,
  containerStyle,
  pickerStyle,
  labelStyle,
  errorStyle,
  placeholder = 'Seleccionar...',
  enabled = true,
}) => {
  const pickerContainerStyle: ViewStyle = {
    borderWidth: 1,
    borderColor: error ? colors.status.error : colors.gray.light,
    borderRadius: 8,
    backgroundColor: colors.base.white,
    paddingHorizontal: spacingValues.md,
    paddingVertical: spacingValues.sm,
    minHeight: 44,
    overflow: 'hidden',
    ...(error ? { borderColor: colors.status.error } : {}),
  };

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={[styles.label, labelStyle]}>{label}</Text>}
      <View style={[pickerContainerStyle, pickerStyle]}>
        <Picker
          selectedValue={value}
          onValueChange={onValueChange}
          enabled={enabled}
          style={styles.picker}
          mode="dropdown"
          itemStyle={Platform.OS === 'ios' ? styles.pickerItem : undefined}
        >
          {placeholder && (
            <Picker.Item label={placeholder} value="" enabled={false} />
          )}
          {options.map((option) => (
            <Picker.Item
              key={String(option.value)}
              label={option.label}
              value={option.value}
            />
          ))}
        </Picker>
      </View>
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
  picker: {
    ...typography.body,
    color: colors.text.primary,
    flex: 1,
    ...(Platform.OS === 'android' && {
      height: 44,
    }),
    ...(Platform.OS === 'web' && {
      height: '100%',
      width: '100%',
    }),
  },
  error: {
    ...typography.small,
    color: colors.status.error,
    marginTop: spacingValues.xs,
  },
  pickerItem: {
    ...typography.body,
    color: colors.text.primary,
  },
});
