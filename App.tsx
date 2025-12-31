import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './src/redux/store/store';
import { Container } from './src/components/common';
import { Text } from './src/components/common';
import { colors } from './src/theme/colors';

export default function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <Container style={styles.container}>
          <Text variant="h1">Operyx</Text>
          <Text variant="body" style={styles.subtitle}>
            Sistema de gestión de producción
          </Text>
          <StatusBar style="auto" />
        </Container>
      </PersistGate>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background.primary,
  },
  subtitle: {
    marginTop: 8,
    color: colors.text.secondary,
  },
});
