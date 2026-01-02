import React, { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  View,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Input, Button } from '../../../components/common';
import type { CreateThreadDto } from '../types';
import { spacingValues } from '../../../theme/spacing';

/**
 * Función para crear el esquema de validación según el modo (crear/editar)
 */
const createThreadSchema = (isEditMode: boolean) => {
  const baseSchema = {
    code: yup
      .string()
      .required('El código es requerido')
      .max(100, 'El código no puede exceder 100 caracteres'),
    type: yup
      .string()
      .required('El tipo es requerido')
      .max(100, 'El tipo no puede exceder 100 caracteres'),
    brand: yup
      .string()
      .required('La marca es requerida')
      .max(100, 'La marca no puede exceder 100 caracteres'),
    gauge: yup
      .string()
      .required('El calibre es requerido')
      .max(50, 'El calibre no puede exceder 50 caracteres'),
    color: yup
      .string()
      .required('El color es requerido')
      .max(100, 'El color no puede exceder 100 caracteres'),
    minStock: yup
      .number()
      .required('El stock mínimo es requerido')
      .min(0, 'El stock mínimo debe ser mayor o igual a 0')
      .typeError('El stock mínimo debe ser un número'),
    price: yup
      .number()
      .required('El precio es requerido')
      .min(0, 'El precio debe ser mayor o igual a 0')
      .typeError('El precio debe ser un número'),
    description: yup.string().nullable(),
    supplierId: yup
      .string()
      .uuid('El ID del proveedor debe ser válido')
      .nullable(),
  };

  // Solo incluir currentStock si no está en modo edición
  if (!isEditMode) {
    return yup.object().shape({
      ...baseSchema,
      currentStock: yup
        .number()
        .min(0, 'El stock actual debe ser mayor o igual a 0')
        .typeError('El stock actual debe ser un número')
        .nullable()
        .transform((value, originalValue) =>
          originalValue === '' ? null : value,
        ),
    });
  }

  return yup.object().shape(baseSchema);
};

interface ThreadFormProps {
  onSubmit: (data: CreateThreadDto) => void | Promise<void>;
  initialValues?: Partial<CreateThreadDto>;
  loading?: boolean;
  submitButtonText?: string;
  isEditMode?: boolean;
}

/**
 * Formulario para crear/editar threads
 */
export const ThreadForm: React.FC<ThreadFormProps> = ({
  onSubmit,
  initialValues,
  loading = false,
  submitButtonText = 'Guardar',
  isEditMode = false,
}) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<CreateThreadDto>({
    resolver: yupResolver(createThreadSchema(isEditMode)),
    defaultValues: {
      code: initialValues?.code || '',
      type: initialValues?.type || '',
      brand: initialValues?.brand || '',
      gauge: initialValues?.gauge || '',
      color: initialValues?.color || '',
      minStock: initialValues?.minStock || 0,
      price: initialValues?.price || 0,
      ...(isEditMode ? {} : { currentStock: initialValues?.currentStock }),
      description: initialValues?.description || '',
      supplierId: initialValues?.supplierId,
    },
  });

  // Estados locales para mantener texto mientras se escribe (permite punto decimal)
  const minStockValue = watch('minStock');
  const priceValue = watch('price');
  const currentStockValue = watch('currentStock');
  const [minStockText, setMinStockText] = useState(
    minStockValue?.toString() || '',
  );
  const [priceText, setPriceText] = useState(priceValue?.toString() || '');
  const [currentStockText, setCurrentStockText] = useState(
    currentStockValue?.toString() || '',
  );

  // Sincronizar estados locales cuando cambian los valores del formulario
  useEffect(() => {
    if (minStockValue !== undefined && minStockValue !== null) {
      const newText = minStockValue.toString();
      if (newText !== minStockText) {
        setMinStockText(newText);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [minStockValue]);

  useEffect(() => {
    if (priceValue !== undefined && priceValue !== null) {
      const newText = priceValue.toString();
      if (newText !== priceText) {
        setPriceText(newText);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [priceValue]);

  useEffect(() => {
    if (currentStockValue !== undefined && currentStockValue !== null) {
      const newText = currentStockValue.toString();
      if (newText !== currentStockText) {
        setCurrentStockText(newText);
      }
    } else if (currentStockValue === null || currentStockValue === undefined) {
      setCurrentStockText('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentStockValue]);

  const onSubmitHandler = (data: CreateThreadDto) => {
    // Convertir campos numéricos vacíos a undefined y agregar weight por defecto si no está presente
    const formData: CreateThreadDto = {
      ...data,
      weight: 0, // Valor por defecto ya que el campo no se muestra en el formulario
      currentStock: data.currentStock === null ? undefined : data.currentStock,
      description: data.description || undefined,
      supplierId: data.supplierId || undefined,
    };
    onSubmit(formData);
  };

  return (
    <KeyboardAvoidingView
      style={styles.keyboardAvoidingView}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      >
        <View style={styles.form}>
          <Controller
            control={control}
            name="code"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Código *"
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
                error={errors.code?.message}
                placeholder="Ej: HILO-001"
              />
            )}
          />

          <Controller
            control={control}
            name="type"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Tipo *"
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
                error={errors.type?.message}
                placeholder="Ej: Algodón"
              />
            )}
          />

          <Controller
            control={control}
            name="brand"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Marca *"
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
                error={errors.brand?.message}
                placeholder="Ej: Marca XYZ"
              />
            )}
          />

          <Controller
            control={control}
            name="gauge"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Calibre *"
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
                error={errors.gauge?.message}
                placeholder="Ej: 20/2"
              />
            )}
          />

          <Controller
            control={control}
            name="color"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Color *"
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
                error={errors.color?.message}
                placeholder="Ej: Azul"
              />
            )}
          />

          <Controller
            control={control}
            name="minStock"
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
                setMinStockText(formatted);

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
                if (minStockText === '' || minStockText === '.') {
                  setMinStockText('0');
                  onChange(0);
                } else {
                  const numValue = parseFloat(minStockText);
                  if (!isNaN(numValue)) {
                    const normalizedText = numValue.toString();
                    setMinStockText(normalizedText);
                    onChange(numValue);
                  }
                }
                onBlur();
              };

              return (
                <Input
                  label="Stock Mínimo (kg) *"
                  value={minStockText}
                  onBlur={handleBlur}
                  onChangeText={handleChange}
                  error={errors.minStock?.message}
                  placeholder="0.00"
                  keyboardType="decimal-pad"
                />
              );
            }}
          />

          <Controller
            control={control}
            name="price"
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
                setPriceText(formatted);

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
                if (priceText === '' || priceText === '.') {
                  setPriceText('0');
                  onChange(0);
                } else {
                  const numValue = parseFloat(priceText);
                  if (!isNaN(numValue)) {
                    const normalizedText = numValue.toString();
                    setPriceText(normalizedText);
                    onChange(numValue);
                  }
                }
                onBlur();
              };

              return (
                <Input
                  label="Precio Unitario *"
                  value={priceText}
                  onBlur={handleBlur}
                  onChangeText={handleChange}
                  error={errors.price?.message}
                  placeholder="0.00"
                  keyboardType="decimal-pad"
                />
              );
            }}
          />

          {/* El stock actual solo se puede establecer al crear, luego se modifica mediante movimientos */}
          {!isEditMode && (
            <Controller
              control={control}
              name="currentStock"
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
                  setCurrentStockText(formatted);

                  // Convertir a número o null si está vacío
                  if (formatted === '' || formatted === '.') {
                    onChange(null);
                  } else {
                    const numValue = parseFloat(formatted);
                    if (!isNaN(numValue)) {
                      onChange(numValue);
                    }
                  }
                };

                const handleBlur = () => {
                  // Al hacer blur, asegurar que el valor sea válido
                  if (currentStockText === '' || currentStockText === '.') {
                    setCurrentStockText('');
                    onChange(null);
                  } else {
                    const numValue = parseFloat(currentStockText);
                    if (!isNaN(numValue)) {
                      const normalizedText = numValue.toString();
                      setCurrentStockText(normalizedText);
                      onChange(numValue);
                    }
                  }
                  onBlur();
                };

                return (
                  <Input
                    label="Stock Actual (kg)"
                    value={currentStockText}
                    onBlur={handleBlur}
                    onChangeText={handleChange}
                    error={errors.currentStock?.message}
                    placeholder="0.00"
                    keyboardType="decimal-pad"
                  />
                );
              }}
            />
          )}

          <Controller
            control={control}
            name="description"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Descripción"
                value={value || ''}
                onBlur={onBlur}
                onChangeText={onChange}
                error={errors.description?.message}
                placeholder="Descripción adicional del hilo"
                multiline
                numberOfLines={3}
              />
            )}
          />

          <Controller
            control={control}
            name="supplierId"
            render={({ field: { onChange, value } }) => (
              <Input
                label="ID Proveedor (UUID)"
                value={value || ''}
                onChangeText={onChange}
                error={errors.supplierId?.message}
                placeholder="UUID del proveedor"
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
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: spacingValues.xl * 2, // Espacio extra para que el botón sea visible
  },
  form: {
    padding: spacingValues.md,
    paddingBottom: spacingValues.xl, // Padding adicional al final del formulario
  },
  submitButton: {
    marginTop: spacingValues.lg,
    marginBottom: spacingValues.xl, // Más espacio al final para que sea visible
  },
});
