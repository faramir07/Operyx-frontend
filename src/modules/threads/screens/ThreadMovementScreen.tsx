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
import { MovementForm } from '../components';
import { useThread, useRegisterStockMovement } from '../hooks';
import type { StockMovementDto } from '../types';
import type { RootStackParamList } from '../../../types/navigation.types';
import { colors } from '../../../theme/colors';
import { spacingValues } from '../../../theme/spacing';

type ThreadMovementScreenRouteProp = RouteProp<
  RootStackParamList,
  'ThreadMovement'
>;
type ThreadMovementScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'ThreadMovement'
>;

export const ThreadMovementScreen: React.FC = () => {
  const route = useRoute<ThreadMovementScreenRouteProp>();
  const navigation = useNavigation<ThreadMovementScreenNavigationProp>();
  const { id } = route.params;

  const { thread, loading: loadingThread } = useThread(id);
  const { registerStockMovement, loading } = useRegisterStockMovement();

  useEffect(() => {
    if (thread) {
      navigation.setOptions({
        title: `Movimiento - ${thread.code}`,
      });
    }
  }, [thread, navigation]);

  const handleSubmit = async (data: StockMovementDto) => {
    try {
      const result = await registerStockMovement(id, data);
      if (result.type === 'threads/registerStockMovement/fulfilled') {
        const movementType = data.type === 'entry' ? 'entrada' : 'salida';
        Alert.alert(
          'Éxito',
          `El movimiento de ${movementType} ha sido registrado correctamente.`,
          [
            {
              text: 'OK',
              onPress: () => {
                navigation.goBack();
              },
            },
          ],
        );
      }
    } catch (error: any) {
      Alert.alert(
        'Error',
        error.message ||
          'No se pudo registrar el movimiento. Por favor, intente nuevamente.',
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
            Stock Actual: {(Number(thread.currentStock) || 0).toFixed(2)} kg
          </Text>
        </Card>

        <MovementForm onSubmit={handleSubmit} loading={loading} />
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
});
