import React, { useEffect } from 'react';
import { View, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Container, Text } from '../../../components/common';
import { ThreadForm } from '../components';
import { useThread, useUpdateThread } from '../hooks';
import type { UpdateThreadDto } from '../types';
import type { RootStackParamList } from '../../../types/navigation.types';
import { colors } from '../../../theme/colors';
import { spacingValues } from '../../../theme/spacing';

type ThreadEditScreenRouteProp = RouteProp<RootStackParamList, 'ThreadEdit'>;
type ThreadEditScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'ThreadEdit'
>;

export const ThreadEditScreen: React.FC = () => {
  const route = useRoute<ThreadEditScreenRouteProp>();
  const navigation = useNavigation<ThreadEditScreenNavigationProp>();
  const { id } = route.params;

  const { thread, loading: loadingThread } = useThread(id);
  const { updateThread, loading } = useUpdateThread();

  useEffect(() => {
    if (thread) {
      navigation.setOptions({
        title: `Editar ${thread.code}`,
      });
    }
  }, [thread, navigation]);

  const handleSubmit = async (data: UpdateThreadDto) => {
    try {
      const result = await updateThread(id, data);
      if (result.type === 'threads/updateThread/fulfilled') {
        Alert.alert(
          'Éxito',
          'Los datos del hilo han sido actualizados correctamente.',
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
          'No se pudo actualizar el hilo. Por favor, intente nuevamente.',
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
      <ThreadForm
        onSubmit={handleSubmit}
        initialValues={thread}
        loading={loading}
        submitButtonText="Actualizar"
        isEditMode={true}
      />
    </Container>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.secondary,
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
});
