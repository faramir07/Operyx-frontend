import React from 'react';
import { TouchableOpacity, StyleSheet, View } from 'react-native';
import { Card, Text } from '../../../components/common';
import { flattenStyle } from '../../../utils/styleHelpers';
import type { ProductSpec } from '../types';
import { colors } from '../../../theme/colors';
import { spacingValues } from '../../../theme/spacing';

interface ProductSpecCardProps {
  productSpec: ProductSpec;
  onPress?: (productSpec: ProductSpec) => void;
  style?: any;
}

/**
 * Función para formatear tiempo en segundos a formato mm:ss
 */
const formatTime = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

/**
 * Componente Card para mostrar una ficha técnica en la lista
 * Muestra información relevante: código, nombre archivo, talla, hilos, tiempo, peso
 */
export const ProductSpecCard: React.FC<ProductSpecCardProps> = ({
  productSpec,
  onPress,
  style,
}) => {
  // Convertir valores numéricos que pueden venir como string desde la API
  const weight = Number(productSpec.weight) || 0;
  const estimatedTime = Number(productSpec.estimatedTime) || 0;

  const handlePress = () => {
    if (onPress) {
      onPress(productSpec);
    }
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.7}
      style={style}
      disabled={!onPress}
    >
      <Card padding={spacingValues.md} backgroundColor={colors.base.white}>
        <View style={styles.header}>
          <Text variant="h3" style={styles.code}>
            {productSpec.code}
          </Text>
        </View>

        <View style={styles.content}>
          <View style={styles.row}>
            <Text variant="body" style={styles.label}>
              Archivo:
            </Text>
            <Text variant="body" style={styles.value} numberOfLines={1}>
              {productSpec.fileName}
            </Text>
          </View>

          <View style={styles.row}>
            <Text variant="body" style={styles.label}>
              Talla:
            </Text>
            <Text variant="body" style={styles.value}>
              {productSpec.size}
            </Text>
          </View>

          {(productSpec.elasticThread ||
            productSpec.lycraThread ||
            productSpec.baseThread) && (
            <View style={styles.hilosSection}>
              <Text variant="caption" style={styles.sectionLabel}>
                Hilos:
              </Text>
              {productSpec.elasticThread && (
                <View style={styles.hiloRow}>
                  <Text variant="caption" style={styles.hiloLabel}>
                    Elástico:
                  </Text>
                  <Text variant="caption" style={styles.hiloValue}>
                    {productSpec.elasticThread.code}
                  </Text>
                </View>
              )}
              {productSpec.lycraThread && (
                <View style={styles.hiloRow}>
                  <Text variant="caption" style={styles.hiloLabel}>
                    Lycra:
                  </Text>
                  <Text variant="caption" style={styles.hiloValue}>
                    {productSpec.lycraThread.code}
                  </Text>
                </View>
              )}
              {productSpec.baseThread && (
                <View style={styles.hiloRow}>
                  <Text variant="caption" style={styles.hiloLabel}>
                    Base:
                  </Text>
                  <Text variant="caption" style={styles.hiloValue}>
                    {productSpec.baseThread.code}
                  </Text>
                </View>
              )}
            </View>
          )}

          <View style={styles.metricsSection}>
            <View style={styles.metricRow}>
              <Text variant="body" style={styles.label}>
                Tiempo Estimado:
              </Text>
              <Text variant="body" style={styles.metricValue}>
                {formatTime(estimatedTime)}
              </Text>
            </View>
            <View style={styles.metricRow}>
              <Text variant="body" style={styles.label}>
                Peso:
              </Text>
              <Text variant="body" style={styles.metricValue}>
                {weight.toFixed(4)} kg
              </Text>
            </View>
          </View>
        </View>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacingValues.sm,
  },
  code: {
    color: colors.primary.blue,
    fontWeight: '600',
    flex: 1,
  },
  content: {
    // gap replaced with marginBottom on children for React Native Web compatibility
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacingValues.xs,
  },
  label: {
    color: colors.text.secondary,
    flex: 1,
  },
  value: {
    color: colors.text.primary,
    fontWeight: '500',
    flex: 1,
    textAlign: 'right',
  },
  hilosSection: {
    marginTop: spacingValues.xs,
    marginBottom: spacingValues.xs,
    paddingTop: spacingValues.sm,
    borderTopWidth: 1,
    borderTopColor: colors.gray.light,
  },
  sectionLabel: {
    color: colors.text.secondary,
    fontWeight: '600',
    marginBottom: spacingValues.xs,
  },
  hiloRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacingValues.xs / 2,
  },
  hiloLabel: {
    color: colors.text.secondary,
    flex: 1,
  },
  hiloValue: {
    color: colors.text.primary,
    fontWeight: '500',
    flex: 1,
    textAlign: 'right',
  },
  metricsSection: {
    marginTop: spacingValues.xs,
    paddingTop: spacingValues.sm,
    borderTopWidth: 1,
    borderTopColor: colors.gray.light,
  },
  metricRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacingValues.xs,
  },
  metricValue: {
    color: colors.primary.orange,
    fontWeight: '600',
    fontSize: 16,
  },
});
