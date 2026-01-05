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
import { useProductSpec, useDeleteProductSpec } from '../hooks';
import type { RootStackParamList } from '../../../types/navigation.types';
import { colors } from '../../../theme/colors';
import { spacingValues } from '../../../theme/spacing';

/**
 * Función para formatear tiempo en segundos a formato mm:ss
 */
const formatTime = (seconds: number): string => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
};

type ProductSpecDetailScreenRouteProp = RouteProp<
  RootStackParamList,
  'ProductSpecDetail'
>;
type ProductSpecDetailScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'ProductSpecDetail'
>;

export const ProductSpecDetailScreen: React.FC = () => {
  const route = useRoute<ProductSpecDetailScreenRouteProp>();
  const navigation = useNavigation<ProductSpecDetailScreenNavigationProp>();
  const { id } = route.params;

  const { productSpec, loading, error, fetchProductSpec } = useProductSpec(id);
  const { deleteProductSpec, loading: deleting } = useDeleteProductSpec();

  // Refrescar datos cuando la pantalla recibe foco (al volver de editar)
  useFocusEffect(
    React.useCallback(() => {
      if (id) {
        fetchProductSpec(id);
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id, fetchProductSpec]),
  );

  useEffect(() => {
    if (productSpec) {
      navigation.setOptions({
        title: productSpec.code,
      });
    }
  }, [productSpec, navigation]);

  const handleEdit = () => {
    if (productSpec) {
      navigation.navigate('ProductSpecEdit', { id: productSpec.id });
    }
  };

  const handleDelete = () => {
    if (!productSpec) return;

    Alert.alert(
      'Eliminar Ficha Técnica',
      `¿Estás seguro de eliminar la ficha técnica ${productSpec.code}? Esta acción no se puede deshacer.`,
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
              await deleteProductSpec(productSpec.id);
              Alert.alert('Éxito', 'Ficha técnica eliminada exitosamente', [
                {
                  text: 'OK',
                  onPress: () => {
                    navigation.goBack();
                  },
                },
              ]);
            } catch (err: any) {
              Alert.alert(
                'Error',
                err.message || 'No se pudo eliminar la ficha técnica',
              );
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
            Cargando información de la ficha técnica...
          </Text>
        </View>
      </Container>
    );
  }

  if (error || !productSpec) {
    return (
      <Container safeArea style={styles.container}>
        <View style={styles.errorContainer}>
          <Text variant="body" style={styles.errorText}>
            {error || 'Ficha técnica no encontrada'}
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
  const weight = Number(productSpec.weight) || 0;
  const estimatedTime = Number(productSpec.estimatedTime) || 0;
  const elasticThreadPercentage =
    productSpec.elasticThreadPercentage !== undefined &&
    productSpec.elasticThreadPercentage !== null
      ? Number(productSpec.elasticThreadPercentage)
      : null;
  const lycraThreadPercentage =
    productSpec.lycraThreadPercentage !== undefined &&
    productSpec.lycraThreadPercentage !== null
      ? Number(productSpec.lycraThreadPercentage)
      : null;
  const baseThreadPercentage =
    productSpec.baseThreadPercentage !== undefined &&
    productSpec.baseThreadPercentage !== null
      ? Number(productSpec.baseThreadPercentage)
      : null;

  return (
    <Container safeArea style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Card padding={spacingValues.md}>
          <View style={styles.header}>
            <Text variant="h2" style={styles.code}>
              {productSpec.code}
            </Text>
          </View>

          <View style={styles.section}>
            <DetailRow label="Nombre de Archivo" value={productSpec.fileName} />
            <DetailRow label="Talla" value={productSpec.size} />
          </View>

          {(productSpec.elasticThread ||
            productSpec.lycraThread ||
            productSpec.baseThread) && (
            <View style={styles.section}>
              <Text variant="h3" style={styles.sectionTitle}>
                Hilos
              </Text>
              {productSpec.elasticThread && (
                <DetailRow
                  label="Hilo Elástico"
                  value={productSpec.elasticThread.code}
                />
              )}
              {productSpec.lycraThread && (
                <DetailRow
                  label="Hilo Lycra"
                  value={productSpec.lycraThread.code}
                />
              )}
              {productSpec.baseThread && (
                <DetailRow
                  label="Hilo Base"
                  value={productSpec.baseThread.code}
                />
              )}
            </View>
          )}

          {elasticThreadPercentage !== null ||
          lycraThreadPercentage !== null ||
          baseThreadPercentage !== null ? (
            <View style={styles.section}>
              <Text variant="h3" style={styles.sectionTitle}>
                Porcentajes de Hilos
              </Text>
              {elasticThreadPercentage !== null && (
                <DetailRow
                  label="Porcentaje Hilo Elástico"
                  value={`${elasticThreadPercentage.toFixed(2)}%`}
                />
              )}
              {lycraThreadPercentage !== null && (
                <DetailRow
                  label="Porcentaje Hilo Lycra"
                  value={`${lycraThreadPercentage.toFixed(2)}%`}
                />
              )}
              {baseThreadPercentage !== null && (
                <DetailRow
                  label="Porcentaje Hilo Base"
                  value={`${baseThreadPercentage.toFixed(2)}%`}
                />
              )}
            </View>
          ) : null}

          <View style={styles.section}>
            <Text variant="h3" style={styles.sectionTitle}>
              Densidades
            </Text>
            <DetailRow
              label="Densidad 1,2: Inicio/Transferencia"
              value={productSpec.density1_2.toString()}
            />
            <DetailRow
              label="Densidad 3: Puño/Transferencia y pierna con elástico"
              value={productSpec.density3.toString()}
            />
            <DetailRow
              label="Densidad 4: Pierna lisa/Pie"
              value={productSpec.density4.toString()}
            />
            <DetailRow
              label="Densidad 5: Talón y puntera/Prepuntera"
              value={productSpec.density5.toString()}
            />
            <DetailRow
              label="Densidad 6: Guía (para cerrar)"
              value={productSpec.density6.toString()}
            />
            <DetailRow
              label="Densidad 7: Desperdicio"
              value={productSpec.density7.toString()}
            />
          </View>

          <View style={styles.section}>
            <Text variant="h3" style={styles.sectionTitle}>
              Métricas
            </Text>
            <DetailRow
              label="Tiempo Estimado"
              value={formatTime(estimatedTime)}
              valueStyle={styles.timeValue}
            />
            <DetailRow
              label="Peso"
              value={`${weight.toFixed(4)} kg`}
              valueStyle={styles.weightValue}
            />
          </View>

          {productSpec.notes && (
            <View style={styles.section}>
              <Text variant="h3" style={styles.sectionTitle}>
                Notas
              </Text>
              <Text variant="body" style={styles.notes}>
                {productSpec.notes}
              </Text>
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
    textAlign: 'center',
    marginBottom: spacingValues.lg,
  },
  backButton: {
    minWidth: 150,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacingValues.md,
  },
  code: {
    color: colors.primary.blue,
    fontWeight: '600',
  },
  section: {
    marginBottom: spacingValues.lg,
    paddingBottom: spacingValues.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray.light,
  },
  sectionTitle: {
    color: colors.primary.blue,
    fontWeight: '600',
    marginBottom: spacingValues.sm,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacingValues.sm,
    paddingVertical: spacingValues.xs,
  },
  label: {
    color: colors.text.secondary,
    flex: 1,
    marginRight: spacingValues.md,
  },
  value: {
    color: colors.text.primary,
    fontWeight: '500',
    flex: 1,
    textAlign: 'right',
  },
  timeValue: {
    color: colors.primary.orange,
    fontWeight: '600',
  },
  weightValue: {
    color: colors.primary.orange,
    fontWeight: '600',
  },
  notes: {
    color: colors.text.primary,
    lineHeight: 24,
  },
  actions: {
    marginTop: spacingValues.md,
    flexDirection: 'row',
    gap: spacingValues.md,
  },
  actionButton: {
    flex: 1,
  },
  deleteButton: {
    borderColor: colors.status.error,
  },
});
