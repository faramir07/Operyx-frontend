import React from 'react';
import { TouchableOpacity, StyleSheet, View } from 'react-native';
import { Card, Text } from '../../../components/common';
import { flattenStyle } from '../../../utils/styleHelpers';
import type { Thread } from '../types';
import { colors } from '../../../theme/colors';
import { spacingValues } from '../../../theme/spacing';

interface ThreadCardProps {
  thread: Thread;
  onPress?: (thread: Thread) => void;
  style?: any;
}

/**
 * Componente Card para mostrar un thread en la lista
 * Muestra información relevante y alerta de stock bajo
 */
export const ThreadCard: React.FC<ThreadCardProps> = ({
  thread,
  onPress,
  style,
}) => {
  // Convertir valores numéricos que pueden venir como string desde la API
  const currentStock = Number(thread.currentStock) || 0;
  const minStock = Number(thread.minStock) || 0;
  const price = Number(thread.price) || 0;
  const totalValue = Number(thread.totalValue) || 0;

  const isBelowMinStock = currentStock < minStock;
  const stockPercentage = minStock > 0 ? (currentStock / minStock) * 100 : 100;

  const handlePress = () => {
    if (onPress) {
      onPress(thread);
    }
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.7}
      style={style}
      disabled={!onPress}
    >
      <Card
        padding={spacingValues.md}
        backgroundColor={
          isBelowMinStock ? colors.secondary.orangeLight : colors.base.white
        }
      >
        <View style={styles.header}>
          <Text variant="h3" style={styles.code}>
            {thread.code}
          </Text>
          {isBelowMinStock && (
            <View style={styles.alertBadge}>
              <Text variant="small" style={styles.alertText}>
                Stock Bajo
              </Text>
            </View>
          )}
        </View>

        <View style={styles.content}>
          <View style={styles.row}>
            <Text variant="body" style={styles.label}>
              Tipo:
            </Text>
            <Text variant="body" style={styles.value}>
              {thread.type}
            </Text>
          </View>

          <View style={styles.row}>
            <Text variant="body" style={styles.label}>
              Marca:
            </Text>
            <Text variant="body" style={styles.value}>
              {thread.brand}
            </Text>
          </View>

          <View style={styles.row}>
            <Text variant="body" style={styles.label}>
              Color:
            </Text>
            <Text variant="body" style={styles.value}>
              {thread.color}
            </Text>
          </View>

          <View style={styles.row}>
            <Text variant="body" style={styles.label}>
              Calibre:
            </Text>
            <Text variant="body" style={styles.value}>
              {thread.gauge}
            </Text>
          </View>

          <View style={styles.stockSection}>
            <View style={styles.stockRow}>
              <Text variant="body" style={styles.label}>
                Stock Actual:
              </Text>
              <Text
                variant="body"
                style={flattenStyle([
                  styles.stockValue,
                  isBelowMinStock ? styles.stockValueLow : null,
                ])}
              >
                {currentStock.toFixed(2)} kg
              </Text>
            </View>
            <View style={styles.stockRow}>
              <Text variant="caption" style={styles.label}>
                Mínimo:
              </Text>
              <Text variant="caption" style={styles.value}>
                {minStock.toFixed(2)} kg
              </Text>
            </View>
          </View>

          <View style={styles.row}>
            <Text variant="body" style={styles.label}>
              Precio Unitario:
            </Text>
            <Text variant="body" style={styles.price}>
              ${price.toFixed(2)}
            </Text>
          </View>

          <View style={styles.row}>
            <Text variant="body" style={styles.label}>
              Valor Total:
            </Text>
            <Text variant="body" style={styles.totalValue}>
              ${totalValue.toFixed(2)}
            </Text>
          </View>

          {thread.supplier && (
            <View style={styles.row}>
              <Text variant="caption" style={styles.label}>
                Proveedor:
              </Text>
              <Text variant="caption" style={styles.value}>
                {thread.supplier.name}
              </Text>
            </View>
          )}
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
  alertBadge: {
    backgroundColor: colors.status.warning,
    paddingHorizontal: spacingValues.sm,
    paddingVertical: spacingValues.xs,
    borderRadius: 4,
  },
  alertText: {
    color: colors.base.white,
    fontWeight: '600',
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
  stockSection: {
    marginTop: spacingValues.xs,
    marginBottom: spacingValues.xs,
    paddingTop: spacingValues.sm,
    borderTopWidth: 1,
    borderTopColor: colors.gray.light,
  },
  stockRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacingValues.xs,
  },
  stockValue: {
    color: colors.status.success,
    fontWeight: '600',
    fontSize: 16,
  },
  stockValueLow: {
    color: colors.status.error,
  },
  price: {
    color: colors.primary.orange,
    fontWeight: '600',
    fontSize: 16,
  },
  totalValue: {
    color: colors.primary.blue,
    fontWeight: '600',
    fontSize: 16,
  },
});
