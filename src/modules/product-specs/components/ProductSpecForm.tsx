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
import { Input, Button, Select, Text } from '../../../components/common';
import type { CreateProductSpecDto } from '../types';
import { Size } from '../types';
import { useThreads } from '../../threads/hooks';
import { spacingValues } from '../../../theme/spacing';
import { flattenStyle } from '../../../utils/styleHelpers';

/**
 * Función para crear el esquema de validación
 */
const createProductSpecSchema = () => {
  return yup
    .object()
    .shape({
      code: yup
        .string()
        .required('El código es requerido')
        .max(50, 'El código no puede exceder 50 caracteres'),
      fileName: yup
        .string()
        .required('El nombre de archivo es requerido')
        .max(255, 'El nombre de archivo no puede exceder 255 caracteres'),
      size: yup
        .mixed<Size>()
        .oneOf(Object.values(Size), 'La talla debe ser válida')
        .required('La talla es requerida'),
      elasticThreadId: yup
        .string()
        .uuid('El ID del hilo elástico debe ser válido')
        .nullable(),
      lycraThreadId: yup
        .string()
        .uuid('El ID del hilo lycra debe ser válido')
        .nullable(),
      baseThreadId: yup
        .string()
        .uuid('El ID del hilo base debe ser válido')
        .nullable(),
      density1_2: yup
        .number()
        .required('La densidad 1,2 es requerida')
        .min(10, 'La densidad debe ser entre 10 y 50')
        .max(50, 'La densidad debe ser entre 10 y 50')
        .typeError('La densidad debe ser un número'),
      density3: yup
        .number()
        .required('La densidad 3 es requerida')
        .min(10, 'La densidad debe ser entre 10 y 50')
        .max(50, 'La densidad debe ser entre 10 y 50')
        .typeError('La densidad debe ser un número'),
      density4: yup
        .number()
        .required('La densidad 4 es requerida')
        .min(10, 'La densidad debe ser entre 10 y 50')
        .max(50, 'La densidad debe ser entre 10 y 50')
        .typeError('La densidad debe ser un número'),
      density5: yup
        .number()
        .required('La densidad 5 es requerida')
        .min(10, 'La densidad debe ser entre 10 y 50')
        .max(50, 'La densidad debe ser entre 10 y 50')
        .typeError('La densidad debe ser un número'),
      density6: yup
        .number()
        .required('La densidad 6 es requerida')
        .min(10, 'La densidad debe ser entre 10 y 50')
        .max(50, 'La densidad debe ser entre 10 y 50')
        .typeError('La densidad debe ser un número'),
      density7: yup
        .number()
        .required('La densidad 7 es requerida')
        .min(10, 'La densidad debe ser entre 10 y 50')
        .max(50, 'La densidad debe ser entre 10 y 50')
        .typeError('La densidad debe ser un número'),
      estimatedTime: yup
        .number()
        .required('El tiempo estimado es requerido')
        .min(0, 'El tiempo estimado debe ser mayor o igual a 0')
        .typeError('El tiempo estimado debe ser un número'),
      weight: yup
        .number()
        .required('El peso es requerido')
        .min(0, 'El peso debe ser mayor o igual a 0')
        .typeError('El peso debe ser un número'),
      elasticThreadPercentage: yup
        .number()
        .min(0, 'El porcentaje debe ser entre 0 y 100')
        .max(100, 'El porcentaje debe ser entre 0 y 100')
        .typeError('El porcentaje debe ser un número')
        .nullable(),
      lycraThreadPercentage: yup
        .number()
        .min(0, 'El porcentaje debe ser entre 0 y 100')
        .max(100, 'El porcentaje debe ser entre 0 y 100')
        .typeError('El porcentaje debe ser un número')
        .nullable(),
      baseThreadPercentage: yup
        .number()
        .min(0, 'El porcentaje debe ser entre 0 y 100')
        .max(100, 'El porcentaje debe ser entre 0 y 100')
        .typeError('El porcentaje debe ser un número')
        .nullable(),
      notes: yup.string().nullable(),
    })
    .test(
      'percentages-sum',
      'Los porcentajes deben sumar 100 (tolerancia ±0.1)',
      function (value) {
        const elastic = value.elasticThreadPercentage ?? 0;
        const lycra = value.lycraThreadPercentage ?? 0;
        const base = value.baseThreadPercentage ?? 0;

        // Si ninguno está definido, está bien
        if (
          !value.elasticThreadPercentage &&
          !value.lycraThreadPercentage &&
          !value.baseThreadPercentage
        ) {
          return true;
        }

        // Si alguno está definido, la suma debe ser 100
        const sum = elastic + lycra + base;
        return Math.abs(sum - 100) <= 0.1;
      },
    );
};

interface ProductSpecFormProps {
  onSubmit: (data: CreateProductSpecDto) => void | Promise<void>;
  initialValues?: Partial<CreateProductSpecDto>;
  loading?: boolean;
  submitButtonText?: string;
}

/**
 * Opciones para el select de tallas
 */
const sizeOptions = [
  { label: '2-4', value: Size.SIZE_2_4 },
  { label: '4-6', value: Size.SIZE_4_6 },
  { label: '6-8', value: Size.SIZE_6_8 },
  { label: '8-10', value: Size.SIZE_8_10 },
  { label: '10-12', value: Size.SIZE_10_12 },
];

/**
 * Formulario para crear/editar fichas técnicas
 */
export const ProductSpecForm: React.FC<ProductSpecFormProps> = ({
  onSubmit,
  initialValues,
  loading = false,
  submitButtonText = 'Guardar',
}) => {
  const { threads, fetchThreads } = useThreads();

  // Cargar threads al montar el componente
  useEffect(() => {
    fetchThreads({ limit: 100 }); // Cargar más threads para los selects
  }, [fetchThreads]);

  // Convertir threads a opciones para los selects
  const threadOptions = threads.map((thread) => ({
    label: `${thread.code} - ${thread.type} ${thread.brand} ${thread.color}`,
    value: thread.id,
  }));

  const {
    control,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm({
    resolver: yupResolver(createProductSpecSchema()) as any,
    defaultValues: {
      code: initialValues?.code || '',
      fileName: initialValues?.fileName || '',
      size: initialValues?.size || Size.SIZE_2_4,
      elasticThreadId: initialValues?.elasticThreadId,
      lycraThreadId: initialValues?.lycraThreadId,
      baseThreadId: initialValues?.baseThreadId,
      density1_2: initialValues?.density1_2 || 15,
      density3: initialValues?.density3 || 20,
      density4: initialValues?.density4 || 18,
      density5: initialValues?.density5 || 22,
      density6: initialValues?.density6 || 16,
      density7: initialValues?.density7 || 12,
      estimatedTime: initialValues?.estimatedTime || 0,
      weight: initialValues?.weight || 0,
      elasticThreadPercentage: initialValues?.elasticThreadPercentage,
      lycraThreadPercentage: initialValues?.lycraThreadPercentage,
      baseThreadPercentage: initialValues?.baseThreadPercentage,
      notes: initialValues?.notes || '',
    },
  });

  // Estados locales para campos decimales
  const weightValue = watch('weight');
  const elasticPercentageValue = watch('elasticThreadPercentage');
  const lycraPercentageValue = watch('lycraThreadPercentage');
  const basePercentageValue = watch('baseThreadPercentage');
  const estimatedTimeValue = watch('estimatedTime');

  const [weightText, setWeightText] = useState(weightValue?.toString() || '');
  const [elasticPercentageText, setElasticPercentageText] = useState(
    elasticPercentageValue?.toString() || '',
  );
  const [lycraPercentageText, setLycraPercentageText] = useState(
    lycraPercentageValue?.toString() || '',
  );
  const [basePercentageText, setBasePercentageText] = useState(
    basePercentageValue?.toString() || '',
  );

  // Estados para tiempo estimado (minutos y segundos)
  const initialTimeInSeconds = initialValues?.estimatedTime || 0;
  const [minutesText, setMinutesText] = useState(
    Math.floor(initialTimeInSeconds / 60).toString(),
  );
  const [secondsText, setSecondsText] = useState(
    (initialTimeInSeconds % 60).toString(),
  );

  // Calcular suma de porcentajes
  const calculatePercentageSum = () => {
    const elastic =
      elasticPercentageValue !== null && elasticPercentageValue !== undefined
        ? Number(elasticPercentageValue)
        : 0;
    const lycra =
      lycraPercentageValue !== null && lycraPercentageValue !== undefined
        ? Number(lycraPercentageValue)
        : 0;
    const base =
      basePercentageValue !== null && basePercentageValue !== undefined
        ? Number(basePercentageValue)
        : 0;
    const sum = (isNaN(elastic) ? 0 : elastic) +
      (isNaN(lycra) ? 0 : lycra) +
      (isNaN(base) ? 0 : base);
    return isNaN(sum) ? 0 : sum;
  };

  const percentageSum = calculatePercentageSum();
  const isPercentageSumValid = Math.abs(percentageSum - 100) <= 0.1;

  // Sincronizar estados locales
  useEffect(() => {
    if (weightValue !== undefined && weightValue !== null) {
      const newText = weightValue.toString();
      if (newText !== weightText) {
        setWeightText(newText);
      }
    }
  }, [weightValue]);

  useEffect(() => {
    if (
      elasticPercentageValue !== undefined &&
      elasticPercentageValue !== null
    ) {
      const newText = elasticPercentageValue.toString();
      if (newText !== elasticPercentageText) {
        setElasticPercentageText(newText);
      }
    } else {
      setElasticPercentageText('');
    }
  }, [elasticPercentageValue]);

  useEffect(() => {
    if (lycraPercentageValue !== undefined && lycraPercentageValue !== null) {
      const newText = lycraPercentageValue.toString();
      if (newText !== lycraPercentageText) {
        setLycraPercentageText(newText);
      }
    } else {
      setLycraPercentageText('');
    }
  }, [lycraPercentageValue]);

  useEffect(() => {
    if (basePercentageValue !== undefined && basePercentageValue !== null) {
      const newText = basePercentageValue.toString();
      if (newText !== basePercentageText) {
        setBasePercentageText(newText);
      }
    } else {
      setBasePercentageText('');
    }
  }, [basePercentageValue]);

  // Sincronizar tiempo estimado cuando cambia el valor del formulario
  useEffect(() => {
    if (estimatedTimeValue !== undefined && estimatedTimeValue !== null) {
      const totalSeconds = estimatedTimeValue;
      const mins = Math.floor(totalSeconds / 60);
      const secs = totalSeconds % 60;
      setMinutesText(mins.toString());
      setSecondsText(secs.toString());
    }
  }, [estimatedTimeValue]);

  const createDecimalHandleChange =
    (
      setter: React.Dispatch<React.SetStateAction<string>>,
      onChange: (...event: any[]) => void,
      decimalPlaces: number = 4,
      allowNull: boolean = false,
    ) =>
    (text: string) => {
      const cleaned = text.replace(/[^0-9.]/g, '');
      const parts = cleaned.split('.');
      let formatted = parts[0] || '';
      if (parts.length > 1) {
        formatted += '.' + parts[1].slice(0, decimalPlaces);
      }
      setter(formatted);

      if (formatted === '' || formatted === '.') {
        onChange(allowNull ? null : 0);
      } else {
        const numValue = parseFloat(formatted);
        onChange(isNaN(numValue) ? (allowNull ? null : 0) : numValue);
      }
    };

  const createDecimalHandleBlur =
    (
      setter: React.Dispatch<React.SetStateAction<string>>,
      onChange: (...event: any[]) => void,
      currentText: string,
      onBlur: () => void,
      allowNull: boolean = false,
    ) =>
    () => {
      if (currentText === '' || currentText === '.') {
        setter(allowNull ? '' : '0');
        onChange(allowNull ? null : 0);
      } else {
        const numValue = parseFloat(currentText);
        if (!isNaN(numValue)) {
          const normalizedText = numValue.toString();
          setter(normalizedText);
          onChange(numValue);
        } else {
          setter(allowNull ? '' : '0');
          onChange(allowNull ? null : 0);
        }
      }
      onBlur();
    };

  const onSubmitHandler = (data: CreateProductSpecDto) => {
    const formData: CreateProductSpecDto = {
      ...data,
      elasticThreadId: data.elasticThreadId || undefined,
      lycraThreadId: data.lycraThreadId || undefined,
      baseThreadId: data.baseThreadId || undefined,
      elasticThreadPercentage: data.elasticThreadPercentage ?? undefined,
      lycraThreadPercentage: data.lycraThreadPercentage ?? undefined,
      baseThreadPercentage: data.baseThreadPercentage ?? undefined,
      notes: data.notes || undefined,
    };
    onSubmit(formData);
  };

  return (
    <KeyboardAvoidingView
      style={styles.keyboardAvoidingView}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 20}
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
                placeholder="Ej: FT-001"
              />
            )}
          />

          <Controller
            control={control}
            name="fileName"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Nombre de Archivo *"
                value={value}
                onBlur={onBlur}
                onChangeText={onChange}
                error={errors.fileName?.message}
                placeholder="Ej: ficha-media-deportiva.pdf"
              />
            )}
          />

          <Controller
            control={control}
            name="size"
            render={({ field: { onChange, value } }) => (
              <Select
                label="Talla *"
                options={sizeOptions}
                value={value}
                onValueChange={onChange}
                error={errors.size?.message}
              />
            )}
          />

          <Controller
            control={control}
            name="elasticThreadId"
            render={({ field: { onChange, value } }) => (
              <Select
                label="Hilo Elástico"
                options={threadOptions}
                value={value || ''}
                onValueChange={(val) => onChange(val || null)}
                error={errors.elasticThreadId?.message}
                placeholder="Seleccionar hilo elástico (opcional)"
              />
            )}
          />

          <Controller
            control={control}
            name="lycraThreadId"
            render={({ field: { onChange, value } }) => (
              <Select
                label="Hilo Lycra"
                options={threadOptions}
                value={value || ''}
                onValueChange={(val) => onChange(val || null)}
                error={errors.lycraThreadId?.message}
                placeholder="Seleccionar hilo lycra (opcional)"
              />
            )}
          />

          <Controller
            control={control}
            name="baseThreadId"
            render={({ field: { onChange, value } }) => (
              <Select
                label="Hilo Base"
                options={threadOptions}
                value={value || ''}
                onValueChange={(val) => onChange(val || null)}
                error={errors.baseThreadId?.message}
                placeholder="Seleccionar hilo base (opcional)"
              />
            )}
          />

          <View style={styles.sectionTitle}>
            <Text style={styles.sectionTitleText}>Densidades (10-50)</Text>
          </View>

          <Controller
            control={control}
            name="density1_2"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Densidad 1,2: Inicio/Transferencia *"
                value={value?.toString() || ''}
                onBlur={onBlur}
                onChangeText={(text) => {
                  const num = parseInt(text, 10);
                  onChange(isNaN(num) ? 0 : num);
                }}
                error={errors.density1_2?.message}
                placeholder="10-50"
                keyboardType="number-pad"
              />
            )}
          />

          <Controller
            control={control}
            name="density3"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Densidad 3: Puño/Transferencia y pierna con elástico *"
                value={value?.toString() || ''}
                onBlur={onBlur}
                onChangeText={(text) => {
                  const num = parseInt(text, 10);
                  onChange(isNaN(num) ? 0 : num);
                }}
                error={errors.density3?.message}
                placeholder="10-50"
                keyboardType="number-pad"
              />
            )}
          />

          <Controller
            control={control}
            name="density4"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Densidad 4: Pierna lisa/Pie *"
                value={value?.toString() || ''}
                onBlur={onBlur}
                onChangeText={(text) => {
                  const num = parseInt(text, 10);
                  onChange(isNaN(num) ? 0 : num);
                }}
                error={errors.density4?.message}
                placeholder="10-50"
                keyboardType="number-pad"
              />
            )}
          />

          <Controller
            control={control}
            name="density5"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Densidad 5: Talón y puntera/Prepuntera *"
                value={value?.toString() || ''}
                onBlur={onBlur}
                onChangeText={(text) => {
                  const num = parseInt(text, 10);
                  onChange(isNaN(num) ? 0 : num);
                }}
                error={errors.density5?.message}
                placeholder="10-50"
                keyboardType="number-pad"
              />
            )}
          />

          <Controller
            control={control}
            name="density6"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Densidad 6: Guía (para cerrar) *"
                value={value?.toString() || ''}
                onBlur={onBlur}
                onChangeText={(text) => {
                  const num = parseInt(text, 10);
                  onChange(isNaN(num) ? 0 : num);
                }}
                error={errors.density6?.message}
                placeholder="10-50"
                keyboardType="number-pad"
              />
            )}
          />

          <Controller
            control={control}
            name="density7"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Densidad 7: Desperdicio *"
                value={value?.toString() || ''}
                onBlur={onBlur}
                onChangeText={(text) => {
                  const num = parseInt(text, 10);
                  onChange(isNaN(num) ? 0 : num);
                }}
                error={errors.density7?.message}
                placeholder="10-50"
                keyboardType="number-pad"
              />
            )}
          />

          <View style={styles.timeContainer}>
            <Text style={styles.timeLabel}>Tiempo Estimado de Producción *</Text>
            <View style={styles.timeInputsRow}>
              <Controller
                control={control}
                name="estimatedTime"
                render={({ field: { onChange, onBlur } }) => (
                  <>
                    <View style={styles.timeInputWrapper}>
                      <Input
                        label="Minutos"
                        value={minutesText}
                        onBlur={() => {
                          const mins = parseInt(minutesText, 10) || 0;
                          const secs = parseInt(secondsText, 10) || 0;
                          const totalSeconds = mins * 60 + secs;
                          onChange(totalSeconds);
                          onBlur();
                        }}
                        onChangeText={(text) => {
                          const cleaned = text.replace(/[^0-9]/g, '');
                          setMinutesText(cleaned);
                          const mins = parseInt(cleaned, 10) || 0;
                          const secs = parseInt(secondsText, 10) || 0;
                          const totalSeconds = mins * 60 + secs;
                          onChange(totalSeconds);
                        }}
                        error={errors.estimatedTime?.message}
                        placeholder="0"
                        keyboardType="number-pad"
                        containerStyle={styles.timeInput}
                      />
                    </View>
                    <View style={styles.timeSeparator}>
                      <Text style={styles.timeSeparatorText}>:</Text>
                    </View>
                    <View style={styles.timeInputWrapper}>
                      <Input
                        label="Segundos"
                        value={secondsText}
                        onBlur={() => {
                          const mins = parseInt(minutesText, 10) || 0;
                          const secs = parseInt(secondsText, 10) || 0;
                          const totalSeconds = mins * 60 + secs;
                          onChange(totalSeconds);
                          onBlur();
                        }}
                        onChangeText={(text) => {
                          const cleaned = text.replace(/[^0-9]/g, '');
                          // Limitar segundos a 0-59
                          const secs = Math.min(parseInt(cleaned, 10) || 0, 59);
                          setSecondsText(secs.toString());
                          const mins = parseInt(minutesText, 10) || 0;
                          const totalSeconds = mins * 60 + secs;
                          onChange(totalSeconds);
                        }}
                        error={errors.estimatedTime?.message}
                        placeholder="0"
                        keyboardType="number-pad"
                        containerStyle={styles.timeInput}
                      />
                    </View>
                  </>
                )}
              />
            </View>
            {errors.estimatedTime?.message && (
              <Text style={styles.timeError}>
                {errors.estimatedTime.message}
              </Text>
            )}
          </View>

          <Controller
            control={control}
            name="weight"
            render={({ field: { onChange, onBlur } }) => (
              <Input
                label="Peso (kg) *"
                value={weightText}
                onBlur={createDecimalHandleBlur(
                  setWeightText,
                  onChange,
                  weightText,
                  onBlur,
                )}
                onChangeText={createDecimalHandleChange(
                  setWeightText,
                  onChange,
                  4,
                )}
                error={errors.weight?.message}
                placeholder="0.0000"
                keyboardType="decimal-pad"
              />
            )}
          />

          <View style={styles.sectionTitle}>
            <View style={styles.percentageSumContainer}>
              <Text style={styles.percentageSumLabel}>
                Suma de Porcentajes de Hilos:
              </Text>
              <Text
                style={flattenStyle([
                  styles.percentageSumValue,
                  !isPercentageSumValid && styles.percentageSumError,
                ])}
              >
                {percentageSum.toFixed(2)}%
              </Text>
              {!isPercentageSumValid && (
                <Text style={styles.percentageSumHint}>
                  (Debe sumar 100%)
                </Text>
              )}
            </View>
          </View>

          <Controller
            control={control}
            name="elasticThreadPercentage"
            render={({ field: { onChange, onBlur } }) => (
              <Input
                label="Porcentaje Hilo Elástico (%)"
                value={elasticPercentageText}
                onBlur={createDecimalHandleBlur(
                  setElasticPercentageText,
                  onChange,
                  elasticPercentageText,
                  onBlur,
                  true,
                )}
                onChangeText={createDecimalHandleChange(
                  setElasticPercentageText,
                  onChange,
                  2,
                  true,
                )}
                error={errors.elasticThreadPercentage?.message}
                placeholder="0.00"
                keyboardType="decimal-pad"
              />
            )}
          />

          <Controller
            control={control}
            name="lycraThreadPercentage"
            render={({ field: { onChange, onBlur } }) => (
              <Input
                label="Porcentaje Hilo Lycra (%)"
                value={lycraPercentageText}
                onBlur={createDecimalHandleBlur(
                  setLycraPercentageText,
                  onChange,
                  lycraPercentageText,
                  onBlur,
                  true,
                )}
                onChangeText={createDecimalHandleChange(
                  setLycraPercentageText,
                  onChange,
                  2,
                  true,
                )}
                error={errors.lycraThreadPercentage?.message}
                placeholder="0.00"
                keyboardType="decimal-pad"
              />
            )}
          />

          <Controller
            control={control}
            name="baseThreadPercentage"
            render={({ field: { onChange, onBlur } }) => (
              <Input
                label="Porcentaje Hilo Base (%)"
                value={basePercentageText}
                onBlur={createDecimalHandleBlur(
                  setBasePercentageText,
                  onChange,
                  basePercentageText,
                  onBlur,
                  true,
                )}
                onChangeText={createDecimalHandleChange(
                  setBasePercentageText,
                  onChange,
                  2,
                  true,
                )}
                error={errors.baseThreadPercentage?.message}
                placeholder="0.00"
                keyboardType="decimal-pad"
              />
            )}
          />

          <Controller
            control={control}
            name="notes"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Notas"
                value={value || ''}
                onBlur={onBlur}
                onChangeText={onChange}
                error={errors.notes?.message}
                placeholder="Notas adicionales sobre la ficha técnica"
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
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: spacingValues.xl * 2,
  },
  form: {
    padding: spacingValues.md,
    paddingBottom: spacingValues.xl,
  },
  sectionTitle: {
    marginTop: spacingValues.md,
    marginBottom: spacingValues.sm,
  },
  sectionTitleText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    paddingHorizontal: spacingValues.xs,
  },
  sectionTitleInput: {
    opacity: 0.7,
  },
  errorInput: {
    marginBottom: spacingValues.md,
  },
  submitButton: {
    marginTop: spacingValues.lg,
    marginBottom: spacingValues.xl,
  },
  timeContainer: {
    marginBottom: spacingValues.md,
  },
  timeLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: spacingValues.sm,
    paddingHorizontal: spacingValues.xs,
  },
  timeInputsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacingValues.sm,
  },
  timeInputWrapper: {
    flex: 1,
  },
  timeInput: {
    flex: 1,
  },
  timeSeparator: {
    paddingBottom: spacingValues.md,
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: 20,
  },
  timeSeparatorText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  timeError: {
    color: '#F56565',
    fontSize: 12,
    marginTop: spacingValues.xs,
    paddingHorizontal: spacingValues.xs,
  },
  percentageSumContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    paddingHorizontal: spacingValues.xs,
  },
  percentageSumLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginRight: spacingValues.sm,
  },
  percentageSumValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#48BB78',
  },
  percentageSumError: {
    color: '#F56565',
  },
  percentageSumHint: {
    fontSize: 12,
    color: '#F56565',
    marginLeft: spacingValues.sm,
    fontStyle: 'italic',
  },
});
