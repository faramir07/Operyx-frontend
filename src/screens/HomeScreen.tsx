import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Container } from '../components/common/Container';
import { Logo } from '../components/common/Logo';
import { FeatureButton } from '../components/common/FeatureButton';
import { Text } from '../components/common/Text';
import { colors } from '../theme/colors';
import { spacingValues } from '../theme/spacing';
import { useResponsive } from '../hooks/useResponsive';

// Definir las funcionalidades principales
const features = [
  {
    id: 'inventory',
    title: 'Inventario de Materia Prima',
    description: 'Gestión de Materiales',
  },
  {
    id: 'product-specs',
    title: 'Fichas Técnicas',
    description: 'Especificaciones de medias',
  },
  {
    id: 'production-orders',
    title: 'Órdenes de Producción',
    description: 'Gestión de órdenes y seguimiento',
  },
  {
    id: 'machines',
    title: 'Maquinaria',
    description: 'Gestión de maquinaria y producción',
  },
  {
    id: 'suppliers',
    title: 'Proveedores',
    description: 'Gestión de proveedores',
  },
  {
    id: 'finished-socks',
    title: 'Medias Terminadas',
    description: 'Inventario de medias terminadas',
  },
  {
    id: 'packaging',
    title: 'Empaques',
    description: 'Gestión de Empaques y ganchos',
  },
];

export const HomeScreen: React.FC = () => {
  const { isWeb, isTablet } = useResponsive();

  const handleFeaturePress = (featureId: string) => {
    // TODO: Navegar a la pantalla correspondiente
    console.log(`Navegar a: ${featureId}`);
  };

  return (
    <Container safeArea style={styles.container}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          isWeb && styles.scrollContentWeb,
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Logo />

        <Text variant="h1" style={styles.title}>
          Operyx
        </Text>
        <Text variant="body" style={styles.subtitle}>
          Sistema de gestión de producción
        </Text>

        <View
          style={[
            styles.featuresContainer,
            (isWeb || isTablet) && styles.featuresGrid,
          ]}
        >
          {features.map((feature) => (
            <FeatureButton
              key={feature.id}
              title={feature.title}
              description={feature.description}
              onPress={() => handleFeaturePress(feature.id)}
              style={isWeb || isTablet ? styles.gridItem : undefined}
            />
          ))}
        </View>
      </ScrollView>
    </Container>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  scrollContent: {
    paddingVertical: spacingValues.lg,
    paddingHorizontal: spacingValues.md,
  },
  scrollContentWeb: {
    maxWidth: 1200,
    alignSelf: 'center',
    width: '100%',
  },
  title: {
    textAlign: 'center',
    color: colors.primary.blue,
    marginBottom: spacingValues.md,
    padding: spacingValues.lg,
  },
  subtitle: {
    textAlign: 'center',
    color: colors.text.secondary,
    marginBottom: spacingValues.xl,
  },
  featuresContainer: {
    width: '100%',
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '48%',
    marginBottom: spacingValues.lg,
  },
});
