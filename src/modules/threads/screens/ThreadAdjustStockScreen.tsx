import React, { useEffect } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Container, Card, Text } from '../../../components/common';
import { AdjustStockForm } from '../components';
import { useThread, useAdjustThreadStock } from '../hooks';
import type { AdjustStockDto } from '../types';
import type { RootStackParamList } from '../../../types/navigation.types';
import { colors } from '../../../theme/colors';
import { spacingValues } from '../../../theme/spacing';

type ThreadAdjustStockScreenRouteProp = RouteProp<
  RootStackParamList,
  'ThreadAdjustStock'
>;
type ThreadAdjustStockScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'ThreadAdjustStock'
>;

export const ThreadAdjustStockScreen: React.FC = () => {
  const route = useRoute<ThreadAdjustStockScreenRouteProp>();
  const navigation = useNavigation<ThreadAdjustStockScreenNavigationProp>();
  const { id } = route.params;

  const { thread, loading: loadingThread } = useThread(id);
  const { adjustThreadStock, loading } = useAdjustThreadStock();

  useEffect(() => {
    if (thread) {
      navigation.setOptions({
        title: `Ajustar Stock - ${thread.code}`,
      });
    }
  }, [thread, navigation]);

  const handleSubmit = async (data: AdjustStockDto) => {
    try {
      const result = await adjustThreadStock(id, data);
      if (result.type === 'threads/adjustThreadStock/fulfilled') {
        const payload = result.payload as any;
        const difference = payload.difference || 0;
        const differencePercentage = payload.differencePercentage || 0;
        const differenceWeight = payload.differenceWeight || 0;

        let message = 'El stock ha sido ajustado correctamente.\n\n';
        if (difference !== 0) {
          const diffType = difference > 0 ? 'sobrante' : 'faltante';
          message += `Diferencia: ${Math.abs(difference).toFixed(2)} kg (${diffType})\n`;
          message += `Porcentaje: ${Math.abs(differencePercentage).toFixed(2)}%\n`;
          message += `Peso de diferencia: ${differenceWeight.toFixed(2)} kg`;
        } else {
          message +=
            'No hay diferencia entre el stock registrado y el stock físico.';
        }

        Alert.alert('Éxito', message, [
          {
            text: 'OK',
            onPress: () => {
              navigation.goBack();
            },
          },
        ]);
      }
    } catch (error: any) {
      Alert.alert(
        'Error',
        error.message ||
          'No se pudo ajustar el stock. Por favor, intente nuevamente.',
      );
    }
  };

  if (loadingThread || !thread) {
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

  return (
    <Container safeArea style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Card padding={spacingValues.md} style={styles.infoCard}>
          <Text variant="h3" style={styles.infoTitle}>
            Información del Hilo
          </Text>
          <Text variant="body" style={styles.infoText}>
            Código: {thread.code}
          </Text>
          <Text variant="body" style={styles.infoText}>
            Stock Actual Registrado:{' '}
            {(Number(thread.currentStock) || 0).toFixed(2)} kg
          </Text>
          <Text variant="caption" style={styles.infoHint}>
            Ingrese el stock físico real después del conteo físico
          </Text>
        </Card>

        <AdjustStockForm
          currentStock={Number(thread.currentStock) || 0}
          onSubmit={handleSubmit}
          loading={loading}
        />
      </ScrollView>
    </Container>
  );
};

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
    padding: spacingValues.xl,
  },
  loadingText: {
    color: colors.text.secondary,
    marginTop: spacingValues.md,
  },
  infoCard: {
    marginBottom: spacingValues.md,
    backgroundColor: colors.secondary.blueLight + '20',
  },
  infoTitle: {
    color: colors.primary.blue,
    marginBottom: spacingValues.sm,
    fontWeight: '600',
  },
  infoText: {
    color: colors.text.primary,
    marginBottom: spacingValues.xs,
  },
  infoHint: {
    color: colors.text.secondary,
    marginTop: spacingValues.sm,
    fontStyle: 'italic',
  },
});
