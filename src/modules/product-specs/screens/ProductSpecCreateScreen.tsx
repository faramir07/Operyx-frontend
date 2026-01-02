import React from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Container } from '../../../components/common';
import { ProductSpecForm } from '../components';
import { useCreateProductSpec } from '../hooks';
import type { CreateProductSpecDto } from '../types';
import type { RootStackParamList } from '../../../types/navigation.types';
import { colors } from '../../../theme/colors';

type ProductSpecCreateScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'ProductSpecCreate'
>;

export const ProductSpecCreateScreen: React.FC = () => {
  const navigation = useNavigation<ProductSpecCreateScreenNavigationProp>();
  const { createProductSpec, loading } = useCreateProductSpec();

  const handleSubmit = async (data: CreateProductSpecDto) => {
    try {
      const result = await createProductSpec(data);
      if (result.type === 'productSpecs/createProductSpec/fulfilled') {
        Alert.alert('Éxito', 'Ficha técnica creada exitosamente', [
          {
            text: 'OK',
            onPress: () => {
              // Navegar a la lista para que se actualice automáticamente
              navigation.navigate('ProductSpecList');
            },
          },
        ]);
      }
    } catch (error: any) {
      Alert.alert(
        'Error',
        error.message || 'No se pudo crear la ficha técnica',
      );
    }
  };

  return (
    <Container safeArea style={styles.container}>
      <ProductSpecForm onSubmit={handleSubmit} loading={loading} />
    </Container>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.secondary,
  },
});
