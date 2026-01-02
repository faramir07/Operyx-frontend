import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './src/redux/store/store';
import { HomeScreen } from './src/screens/HomeScreen';
import {
  ThreadListScreen,
  ThreadDetailScreen,
  ThreadCreateScreen,
  ThreadEditScreen,
  ThreadMovementScreen,
  ThreadAdjustStockScreen,
} from './src/modules/threads/screens';
import {
  ProductSpecListScreen,
  ProductSpecDetailScreen,
  ProductSpecCreateScreen,
  ProductSpecEditScreen,
} from './src/modules/product-specs/screens';
import { colors } from './src/theme/colors';
import type { RootStackParamList } from './src/types/navigation.types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={{
              headerStyle: {
                backgroundColor: colors.primary.blue,
              },
              headerTintColor: colors.base.white,
              headerTitleStyle: {
                fontWeight: '600',
              },
            }}
          >
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{ title: 'Operyx' }}
            />
            <Stack.Screen
              name="ThreadList"
              component={ThreadListScreen}
              options={{ title: 'Inventario de Materia Prima' }}
            />
            <Stack.Screen
              name="ThreadDetail"
              component={ThreadDetailScreen}
              options={{ title: 'Detalle de Hilo' }}
            />
            <Stack.Screen
              name="ThreadCreate"
              component={ThreadCreateScreen}
              options={{ title: 'Nuevo Hilo' }}
            />
            <Stack.Screen
              name="ThreadEdit"
              component={ThreadEditScreen}
              options={{ title: 'Editar Hilo' }}
            />
            <Stack.Screen
              name="ThreadMovement"
              component={ThreadMovementScreen}
              options={{ title: 'Registrar Movimiento' }}
            />
            <Stack.Screen
              name="ThreadAdjustStock"
              component={ThreadAdjustStockScreen}
              options={{ title: 'Ajustar Stock' }}
            />
            <Stack.Screen
              name="ProductSpecList"
              component={ProductSpecListScreen}
              options={{ title: 'Fichas Técnicas' }}
            />
            <Stack.Screen
              name="ProductSpecDetail"
              component={ProductSpecDetailScreen}
              options={{ title: 'Detalle de Ficha Técnica' }}
            />
            <Stack.Screen
              name="ProductSpecCreate"
              component={ProductSpecCreateScreen}
              options={{ title: 'Nueva Ficha Técnica' }}
            />
            <Stack.Screen
              name="ProductSpecEdit"
              component={ProductSpecEditScreen}
              options={{ title: 'Editar Ficha Técnica' }}
            />
          </Stack.Navigator>
          <StatusBar style="light" />
        </NavigationContainer>
      </PersistGate>
    </Provider>
  );
}
