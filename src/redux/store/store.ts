import { configureStore } from '@reduxjs/toolkit';
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { combineReducers } from '@reduxjs/toolkit';

// Importar reducers aquí cuando los crees
// import authReducer from '../slice/auth.slice';
import { threadsReducer } from '../slice/threads';
import { productSpecsReducer } from '../slice/product-specs';

const rootReducer = combineReducers({
  // auth: authReducer,
  threads: threadsReducer,
  productSpecs: productSpecsReducer,
  // Agregar más reducers aquí
});

const persistConfig = {
  key: 'root',
  version: 1,
  storage: AsyncStorage,
  // whitelist: ['auth'], // Solo persistir ciertos reducers
  // blacklist: [], // No persistir ciertos reducers
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
