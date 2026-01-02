import React from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Container } from '../../../components/common';
import { ThreadForm } from '../components';
import { useCreateThread } from '../hooks';
import type { CreateThreadDto } from '../types';
import type { RootStackParamList } from '../../../types/navigation.types';
import { colors } from '../../../theme/colors';

type ThreadCreateScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'ThreadCreate'
>;

export const ThreadCreateScreen: React.FC = () => {
  const navigation = useNavigation<ThreadCreateScreenNavigationProp>();
  const { createThread, loading } = useCreateThread();

  const handleSubmit = async (data: CreateThreadDto) => {
    try {
      const result = await createThread(data);
      if (result.type === 'threads/createThread/fulfilled') {
        Alert.alert('Éxito', 'Hilo creado exitosamente', [
          {
            text: 'OK',
            onPress: () => {
              // Navegar a la lista para que se actualice automáticamente
              navigation.navigate('ThreadList');
            },
          },
        ]);
      }
    } catch (error: any) {
      Alert.alert('Error', error.message || 'No se pudo crear el hilo');
    }
  };

  return (
    <Container safeArea style={styles.container}>
      <ThreadForm onSubmit={handleSubmit} loading={loading} />
    </Container>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.secondary,
  },
});
