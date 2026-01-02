import React, { useEffect } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import {
  useNavigation,
  useRoute,
  RouteProp,
  useFocusEffect,
} from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Container, Text, Button, Card } from '../../../components/common';
import { flattenStyle } from '../../../utils/styleHelpers';
import { useThread, useDeleteThread } from '../hooks';
import type { Thread } from '../types';
import type { RootStackParamList } from '../../../types/navigation.types';
import { colors } from '../../../theme/colors';
import { spacingValues } from '../../../theme/spacing';

type ThreadDetailScreenRouteProp = RouteProp<
  RootStackParamList,
  'ThreadDetail'
>;
type ThreadDetailScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'ThreadDetail'
>;

export const ThreadDetailScreen: React.FC = () => {
  const route = useRoute<ThreadDetailScreenRouteProp>();
  const navigation = useNavigation<ThreadDetailScreenNavigationProp>();
  const { id } = route.params;

  const { thread, loading, error, fetchThread } = useThread(id);
  const { deleteThread, loading: deleting } = useDeleteThread();

  // Refrescar datos cuando la pantalla recibe foco (al volver de editar/movimiento/ajuste)
  useFocusEffect(
    React.useCallback(() => {
      if (id) {
        fetchThread(id);
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id, fetchThread]),
  );

  useEffect(() => {
    if (thread) {
      navigation.setOptions({
        title: thread.code,
      });
    }
  }, [thread, navigation]);

  const handleEdit = () => {
    if (thread) {
      navigation.navigate('ThreadEdit', { id: thread.id });
    }
  };

  const handleMovement = () => {
    if (thread) {
      navigation.navigate('ThreadMovement', { id: thread.id });
    }
  };

  const handleAdjustStock = () => {
    if (thread) {
      navigation.navigate('ThreadAdjustStock', { id: thread.id });
    }
  };

  const handleDelete = () => {
    if (!thread) return;

    Alert.alert(
      'Eliminar Hilo',
      `¿Estás seguro de eliminar el hilo ${thread.code}? Esta acción no se puede deshacer.`,
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteThread(thread.id);
              navigation.goBack();
            } catch (err) {
              Alert.alert('Error', 'No se pudo eliminar el hilo');
            }
          },
        },
      ],
    );
  };

  if (loading) {
    return (
      <Container safeArea style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={colors.primary.orange} />
          <Text variant="body" style={styles.loadingText}>
            Cargando información del hilo...
          </Text>
        </View>
      </Container>
    );
  }

  if (error || !thread) {
    return (
      <Container safeArea style={styles.container}>
        <View style={styles.errorContainer}>
          <Text variant="body" style={styles.errorText}>
            {error || 'Hilo no encontrado'}
          </Text>
          <Button
            title="Volver"
            onPress={() => navigation.goBack()}
            variant="primary"
            style={styles.backButton}
          />
        </View>
      </Container>
    );
  }

  // Convertir valores numéricos que pueden venir como string desde la API
  const currentStock = Number(thread.currentStock) || 0;
  const minStock = Number(thread.minStock) || 0;
  const price = Number(thread.price) || 0;
  const totalValue = Number(thread.totalValue) || 0;

  const isBelowMinStock = currentStock < minStock;

  return (
    <Container safeArea style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Card padding={spacingValues.md}>
          <View style={styles.header}>
            <Text variant="h2" style={styles.code}>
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

          <View style={styles.section}>
            <DetailRow label="Tipo" value={thread.type} />
            <DetailRow label="Marca" value={thread.brand} />
            <DetailRow label="Color" value={thread.color} />
            <DetailRow label="Calibre" value={thread.gauge} />
          </View>

          <View style={styles.section}>
            <Text variant="h3" style={styles.sectionTitle}>
              Stock
            </Text>
            <DetailRow
              label="Stock Actual"
              value={`${currentStock.toFixed(2)} kg`}
              valueStyle={
                isBelowMinStock ? styles.stockLow : styles.stockNormal
              }
            />
            <DetailRow
              label="Stock Mínimo"
              value={`${minStock.toFixed(2)} kg`}
            />
          </View>

          <View style={styles.section}>
            <Text variant="h3" style={styles.sectionTitle}>
              Precio
            </Text>
            <DetailRow
              label="Precio Unitario"
              value={`$${price.toFixed(2)}`}
              valueStyle={styles.price}
            />
            <DetailRow
              label="Valor Total del Inventario"
              value={`$${totalValue.toFixed(2)}`}
              valueStyle={styles.totalValue}
            />
          </View>

          {thread.description && (
            <View style={styles.section}>
              <Text variant="h3" style={styles.sectionTitle}>
                Descripción
              </Text>
              <Text variant="body" style={styles.description}>
                {thread.description}
              </Text>
            </View>
          )}

          {thread.supplier && (
            <View style={styles.section}>
              <Text variant="h3" style={styles.sectionTitle}>
                Proveedor
              </Text>
              <DetailRow label="Nombre" value={thread.supplier.name} />
              {thread.supplier.code && (
                <DetailRow label="Código" value={thread.supplier.code} />
              )}
            </View>
          )}

          <View style={styles.actions}>
            <Button
              title="Editar"
              onPress={handleEdit}
              variant="primary"
              style={styles.actionButton}
            />
            <Button
              title="Movimiento"
              onPress={handleMovement}
              variant="secondary"
              style={styles.actionButton}
            />
            <Button
              title="Ajustar Stock"
              onPress={handleAdjustStock}
              variant="outline"
              style={styles.actionButton}
            />
            <Button
              title="Eliminar"
              onPress={handleDelete}
              variant="outline"
              style={
                flattenStyle([styles.actionButton, styles.deleteButton]) as any
              }
              loading={deleting}
            />
          </View>
        </Card>
      </ScrollView>
    </Container>
  );
};

interface DetailRowProps {
  label: string;
  value: string;
  valueStyle?: any;
}

const DetailRow: React.FC<DetailRowProps> = ({ label, value, valueStyle }) => (
  <View style={styles.row}>
    <Text variant="body" style={styles.label}>
      {label}:
    </Text>
    <Text variant="body" style={flattenStyle([styles.value, valueStyle])}>
      {value}
    </Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.secondary,
  },
  scrollContent: {
    padding: spacingValues.md,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: colors.text.secondary,
    marginTop: spacingValues.md,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacingValues.xl,
  },
  errorText: {
    color: colors.status.error,
    marginBottom: spacingValues.md,
    textAlign: 'center',
  },
  backButton: {
    marginTop: spacingValues.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacingValues.md,
    paddingBottom: spacingValues.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray.light,
  },
  code: {
    color: colors.primary.blue,
    fontWeight: '600',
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
  section: {
    marginBottom: spacingValues.lg,
  },
  sectionTitle: {
    color: colors.primary.blue,
    marginBottom: spacingValues.sm,
    fontWeight: '600',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacingValues.sm,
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
  stockNormal: {
    color: colors.status.success,
    fontWeight: '600',
  },
  stockLow: {
    color: colors.status.error,
    fontWeight: '600',
  },
  price: {
    color: colors.primary.orange,
    fontWeight: '600',
    fontSize: 18,
  },
  totalValue: {
    color: colors.primary.blue,
    fontWeight: '600',
    fontSize: 18,
  },
  description: {
    color: colors.text.primary,
    lineHeight: 24,
  },
  actions: {
    marginTop: spacingValues.md,
  },
  actionButton: {
    marginBottom: spacingValues.sm,
  },
  deleteButton: {
    borderColor: colors.status.error,
  },
});
