import React, { useEffect } from 'react';
import { View, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Container, Text } from '../../../components/common';
import { ProductSpecForm } from '../components';
import { useProductSpec, useUpdateProductSpec } from '../hooks';
import type { UpdateProductSpecDto } from '../types';
import type { RootStackParamList } from '../../../types/navigation.types';
import { colors } from '../../../theme/colors';
import { spacingValues } from '../../../theme/spacing';

type ProductSpecEditScreenRouteProp = RouteProp<
  RootStackParamList,
  'ProductSpecEdit'
>;
type ProductSpecEditScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'ProductSpecEdit'
>;

export const ProductSpecEditScreen: React.FC = () => {
  const route = useRoute<ProductSpecEditScreenRouteProp>();
  const navigation = useNavigation<ProductSpecEditScreenNavigationProp>();
  const { id } = route.params;

  const { productSpec, loading: loadingProductSpec } = useProductSpec(id);
  const { updateProductSpec, loading } = useUpdateProductSpec();

  useEffect(() => {
    if (productSpec) {
      navigation.setOptions({
        title: `Editar ${productSpec.code}`,
      });
    }
  }, [productSpec, navigation]);

  const handleSubmit = async (data: UpdateProductSpecDto) => {
    try {
      const result = await updateProductSpec(id, data);
      if (result.type === 'productSpecs/updateProductSpec/fulfilled') {
        // Navegar a la pantalla de detalles de la ficha técnica
        navigation.navigate('ProductSpecDetail', { id });
        // Mostrar mensaje de éxito después de un pequeño delay para que la navegación se complete
        setTimeout(() => {
          Alert.alert('Éxito', 'Ficha técnica actualizada exitosamente');
        }, 300);
      } else if (result.type === 'productSpecs/updateProductSpec/rejected') {
        // Manejar error del thunk
        const errorMessage =
          (result.payload as string) || 'No se pudo actualizar la ficha técnica';
        Alert.alert('Error', errorMessage);
      }
    } catch (error: any) {
      Alert.alert(
        'Error',
        error.message || 'No se pudo actualizar la ficha técnica',
      );
    }
  };

  if (loadingProductSpec || !productSpec) {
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

  return (
    <Container safeArea style={styles.container}>
      <ProductSpecForm
        onSubmit={handleSubmit}
        initialValues={productSpec}
        loading={loading}
        submitButtonText="Actualizar"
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
