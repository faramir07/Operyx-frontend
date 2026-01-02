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
import { Input, Button, Select } from '../../../components/common';
import type { StockMovementDto } from '../types';
import { MovementType } from '../types';
import { spacingValues } from '../../../theme/spacing';

/**
 * Esquema de validación para MovementForm
 */
const movementSchema = yup.object().shape({
  quantity: yup
    .number()
    .required('La cantidad es requerida')
    .min(0.01, 'La cantidad debe ser mayor a 0')
    .typeError('La cantidad debe ser un número'),
  type: yup
    .mixed<MovementType>()
    .oneOf(
      [MovementType.ENTRY, MovementType.EXIT],
      'Tipo de movimiento inválido',
    )
    .required('El tipo de movimiento es requerido'),
  reason: yup.string().nullable(),
});

interface MovementFormProps {
  onSubmit: (data: StockMovementDto) => void | Promise<void>;
  initialValues?: Partial<StockMovementDto>;
  loading?: boolean;
  submitButtonText?: string;
}

/**
 * Formulario para registrar movimientos de stock
 */
export const MovementForm: React.FC<MovementFormProps> = ({
  onSubmit,
  initialValues,
  loading = false,
  submitButtonText = 'Registrar Movimiento',
}) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<StockMovementDto>({
    resolver: yupResolver(movementSchema),
    defaultValues: {
      quantity: initialValues?.quantity || 0,
      type: initialValues?.type || MovementType.ENTRY,
      reason: initialValues?.reason || '',
    },
  });

  // Estado local para mantener el texto del input mientras el usuario escribe
  const quantityValue = watch('quantity');
  const [quantityText, setQuantityText] = useState(
    quantityValue?.toString() || '',
  );

  // Sincronizar el estado local cuando cambia el valor del formulario (desde fuera)
  useEffect(() => {
    if (quantityValue !== undefined && quantityValue !== null) {
      const newText = quantityValue.toString();
      if (newText !== quantityText) {
        setQuantityText(newText);
      }
    }
  }, [quantityValue]);

  const onSubmitHandler = (data: StockMovementDto) => {
    const formData: StockMovementDto = {
      ...data,
      reason: data.reason || undefined,
    };
    onSubmit(formData);
  };

  const movementTypeOptions = [
    { label: 'Entrada', value: MovementType.ENTRY },
    { label: 'Salida', value: MovementType.EXIT },
  ];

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
          <Controller
            control={control}
            name="type"
            render={({ field: { onChange, value } }) => (
              <Select
                label="Tipo de Movimiento *"
                options={movementTypeOptions}
                value={value}
                onValueChange={onChange}
                error={errors.type?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="quantity"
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
                setQuantityText(formatted);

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
                if (quantityText === '' || quantityText === '.') {
                  setQuantityText('0');
                  onChange(0);
                } else {
                  const numValue = parseFloat(quantityText);
                  if (!isNaN(numValue)) {
                    // Normalizar el texto (ej: "12." -> "12.00" o "12")
                    const normalizedText = numValue.toString();
                    setQuantityText(normalizedText);
                    onChange(numValue);
                  }
                }
                onBlur();
              };

              return (
                <Input
                  label="Cantidad (kg) *"
                  value={quantityText}
                  onBlur={handleBlur}
                  onChangeText={handleChange}
                  error={errors.quantity?.message}
                  placeholder="0.00"
                  keyboardType="decimal-pad"
                />
              );
            }}
          />

          <Controller
            control={control}
            name="reason"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Motivo"
                value={value || ''}
                onBlur={onBlur}
                onChangeText={onChange}
                error={errors.reason?.message}
                placeholder="Motivo del movimiento"
                multiline
                numberOfLines={3}
              />
            )}
          />

          <Button
            title={submitButtonText}
            onPress={handleSubmit(onSubmitHandler)}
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
  submitButton: {
    marginTop: spacingValues.lg,
    marginBottom: spacingValues.md,
  },
});
