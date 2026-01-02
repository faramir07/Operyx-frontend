import React, { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { Input, Button } from '../../../components/common';
import type { AdjustStockDto } from '../types';
import { spacingValues } from '../../../theme/spacing';

/**
 * Esquema de validación para AdjustStockForm
 */
const adjustStockSchema = yup.object().shape({
  physicalStock: yup
    .number()
    .required('El stock físico es requerido')
    .min(0, 'El stock físico debe ser mayor o igual a 0')
    .typeError('El stock físico debe ser un número'),
});

interface AdjustStockFormProps {
  currentStock?: number;
  onSubmit: (data: AdjustStockDto) => void | Promise<void>;
  loading?: boolean;
  submitButtonText?: string;
}

/**
 * Formulario para ajustar/rectificar el stock físico
 */
export const AdjustStockForm: React.FC<AdjustStockFormProps> = ({
  currentStock,
  onSubmit,
  loading = false,
  submitButtonText = 'Ajustar Stock',
}) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<AdjustStockDto>({
    resolver: yupResolver(adjustStockSchema),
    defaultValues: {
      physicalStock: currentStock || 0,
    },
  });

  // Estado local para mantener el texto mientras se escribe (permite punto decimal)
  const physicalStockValue = watch('physicalStock');
  const [physicalStockText, setPhysicalStockText] = useState(
    physicalStockValue?.toString() || '',
  );

  // Sincronizar estado local cuando cambia el valor del formulario
  useEffect(() => {
    if (physicalStockValue !== undefined && physicalStockValue !== null) {
      const newText = physicalStockValue.toString();
      if (newText !== physicalStockText) {
        setPhysicalStockText(newText);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [physicalStockValue]);

  return (
    <KeyboardAvoidingView
      style={styles.keyboardAvoidingView}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.container}>
          {currentStock !== undefined && (
            <Input
              label="Stock Actual Registrado"
              value={currentStock.toString()}
              editable={false}
              containerStyle={styles.readonlyInput}
            />
          )}

          <Controller
            control={control}
            name="physicalStock"
            render={({ field: { onChange, onBlur } }) => {
              const handleChange = (text: string) => {
                // Permitir solo números y un punto decimal
                const cleaned = text.replace(/[^0-9.]/g, '');
                // Asegurar solo un punto decimal
                const parts = cleaned.split('.');
                let formatted = parts[0] || '';
                if (parts.length > 1) {
                  // Limitar a 2 decimales
                  formatted += '.' + parts[1].slice(0, 2);
                }

                // Actualizar el estado local (texto) inmediatamente
                setPhysicalStockText(formatted);

                // Convertir a número y actualizar el formulario
                if (formatted === '' || formatted === '.') {
                  onChange(0);
                } else {
                  const numValue = parseFloat(formatted);
                  if (!isNaN(numValue)) {
                    onChange(numValue);
                  }
                }
              };

              const handleBlur = () => {
                // Al hacer blur, asegurar que el valor sea válido
                if (physicalStockText === '' || physicalStockText === '.') {
                  setPhysicalStockText('0');
                  onChange(0);
                } else {
                  const numValue = parseFloat(physicalStockText);
                  if (!isNaN(numValue)) {
                    const normalizedText = numValue.toString();
                    setPhysicalStockText(normalizedText);
                    onChange(numValue);
                  }
                }
                onBlur();
              };

              return (
                <Input
                  label="Stock Físico Real *"
                  value={physicalStockText}
                  onBlur={handleBlur}
                  onChangeText={handleChange}
                  error={errors.physicalStock?.message}
                  placeholder="0.00"
                  keyboardType="decimal-pad"
                />
              );
            }}
          />

          <Button
            title={submitButtonText}
            onPress={handleSubmit(onSubmit)}
            loading={loading}
            style={styles.submitButton}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    padding: spacingValues.md,
  },
  readonlyInput: {
    opacity: 0.7,
  },
  submitButton: {
    marginTop: spacingValues.lg,
    marginBottom: spacingValues.md,
  },
});
