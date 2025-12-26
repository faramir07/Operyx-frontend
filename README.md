# Operyx Frontend

Aplicación móvil desarrollada con React Native y Expo para Operyx.

## 🚀 Tecnologías

- **React Native** - Framework móvil
- **Expo** - Plataforma de desarrollo
- **TypeScript** - Tipado estático
- **Redux Toolkit** - Gestión de estado
- **Redux Persist** - Persistencia de estado
- **React Navigation** - Navegación
- **Axios** - Cliente HTTP
- **AsyncStorage** - Almacenamiento local

## 📋 Requisitos Previos

- Node.js (v18 o superior)
- npm o yarn
- Expo CLI (opcional, se puede usar `npx expo`)

## 🔧 Instalación

1. Clonar el repositorio
```bash
git clone <repository-url>
cd Operyx-frontend
```

2. Instalar dependencias
```bash
npm install
```

3. Configurar variables de entorno

Crear un archivo `.env` en la raíz del proyecto o configurar en `app.json`:

```json
{
  "expo": {
    "extra": {
      "apiUrl": "http://localhost:3000"
    }
  }
}
```

## 🏃 Ejecutar la aplicación

### Desarrollo
```bash
npm start
```

### Android
```bash
npm run android
```

### iOS
```bash
npm run ios
```

### Web
```bash
npm run web
```

## 📁 Estructura del Proyecto

```
src/
├── app/              # Navegación y screens
├── components/       # Componentes reutilizables
├── redux/           # Redux store y slices
│   ├── hooks/       # Custom hooks de Redux
│   ├── slice/       # Redux slices
│   └── store/       # Configuración del store
├── services/        # Servicios API
├── types/           # Tipos TypeScript
└── utils/           # Utilidades
    ├── axiosInstance.ts
    └── constants.ts
```

## 🔐 Autenticación

El proyecto utiliza JWT para autenticación. Los tokens se almacenan en AsyncStorage y se incluyen automáticamente en las peticiones protegidas.

## 📝 Uso de Redux

### Usar hooks tipados

```typescript
import { useAppSelector, useAppDispatch } from './src/redux/hooks';

function MyComponent() {
  const data = useAppSelector((state) => state.auth.user);
  const dispatch = useAppDispatch();
  
  // ...
}
```

### Crear un slice

```typescript
import { createSlice } from '@reduxjs/toolkit';

const mySlice = createSlice({
  name: 'myFeature',
  initialState: { ... },
  reducers: { ... }
});

export default mySlice.reducer;
```

## 🌐 Configuración de API

La URL de la API se configura en `src/utils/constants.ts` y puede ser sobrescrita con variables de entorno.

## 📱 Plataformas Soportadas

- iOS
- Android
- Web (Expo Web)

## 🛠️ Scripts Disponibles

- `npm start` - Iniciar servidor de desarrollo
- `npm run android` - Ejecutar en Android
- `npm run ios` - Ejecutar en iOS
- `npm run web` - Ejecutar en navegador web

## 📚 Recursos

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)

## 🤝 Contribuir

1. Crear una rama para tu feature (`git checkout -b feature/AmazingFeature`)
2. Commitear tus cambios (`git commit -m 'Add some AmazingFeature'`)
3. Push a la rama (`git push origin feature/AmazingFeature`)
4. Abrir un Pull Request

## 📄 Licencia

Este proyecto es privado y confidencial.

