# Guía de Conexión desde Móvil

## ✅ Configuración Actual

### Frontend (Configurado con variables de entorno separadas)

- **Web**: Se configura con `EXPO_PUBLIC_API_URL_WEB` o `apiUrlWeb` en `app.json`
  - Por defecto: `http://localhost:3000`
- **Móvil**: Se configura con `EXPO_PUBLIC_API_URL_MOBILE` o `apiUrlMobile` en `app.json`
  - Por defecto: `http://192.168.1.4:3000` (IP local de tu computadora)

### Backend (Actualizado ✅)

- **Puerto**: `3000` (por defecto, configurable con variable de entorno `PORT`)
- **CORS**: En modo desarrollo, ahora permite **todas las conexiones** (incluye móvil con IP local)
  - Esto permite conexiones desde cualquier IP local del móvil
  - En producción, solo permitirá el frontend configurado

## 📱 Pasos para Conectar desde Móvil

### 1. Verificar que el Backend esté Corriendo

```bash
cd Operyx-backend
npm run start:dev
```

Deberías ver:

```
Application is running on: http://localhost:3000
```

### 2. Configurar Variables de Entorno

Tienes dos opciones para configurar las URLs del API:

#### Opción A: Usar `app.json` (Recomendado para desarrollo)

Edita `app.json` y modifica el campo `extra`:

```json
"extra": {
  "apiUrlWeb": "http://localhost:3000",
  "apiUrlMobile": "http://TU_IP_LOCAL:3000"
}
```

#### Opción B: Usar archivo `.env` (Recomendado para producción)

Crea un archivo `.env` en la raíz del proyecto:

```env
EXPO_PUBLIC_API_URL_WEB=http://localhost:3000
EXPO_PUBLIC_API_URL_MOBILE=http://TU_IP_LOCAL:3000
```

#### Obtener tu IP Local

Ejecuta:

```powershell
ipconfig
```

Y busca "Dirección IPv4" de tu adaptador WiFi/Ethernet (ej: `192.168.1.4`)

**Nota:** Después de cambiar las variables, reinicia el servidor de desarrollo de Expo.

### 3. Verificar Firewall de Windows

Asegúrate de que el puerto 3000 esté permitido:

1. Abre "Firewall de Windows Defender con seguridad avanzada"
2. Ve a "Reglas de entrada"
3. Verifica que haya una regla para el puerto 3000
4. Si no existe, crea una nueva regla para permitir el puerto 3000 TCP

### 4. Verificar Red WiFi

- Tu dispositivo móvil debe estar en la **misma red WiFi** que tu computadora
- No uses datos móviles

### 5. Probar Conexión

**Desde el navegador del móvil:**

Abre: `http://192.168.1.4:3000/api/docs`

Si puedes ver la documentación de Swagger, el backend está accesible.

**Desde la app:**

- Abre la app en Expo Go o tu dispositivo
- Intenta acceder al inventario de hilos
- Debería cargar los datos desde el backend

## 🐛 Troubleshooting

### Error: "Network request failed"

1. Verifica que el backend esté corriendo
2. Verifica que tu IP sea correcta en la configuración
3. Verifica que el firewall permita conexiones en el puerto 3000
4. Verifica que ambos dispositivos estén en la misma red WiFi

### Error: CORS

- El backend ahora está configurado para aceptar conexiones desde IPs locales
- Si persiste, reinicia el backend después de los cambios

### La IP cambió

Si cambias de red WiFi:

1. Obtén tu nueva IP con `ipconfig`
2. Actualiza la configuración en `app.json` o `.env`:
   - En `app.json`: cambia `apiUrlMobile` en el campo `extra`
   - O en `.env`: cambia `EXPO_PUBLIC_API_URL_MOBILE`
3. Reinicia el servidor de desarrollo de Expo
4. Reinicia la app en el móvil

## 📝 Orden de Precedencia

Las variables de entorno se resuelven en el siguiente orden:

1. **Variables de entorno de Expo** (`EXPO_PUBLIC_API_URL_WEB` / `EXPO_PUBLIC_API_URL_MOBILE`)
2. **Campo `extra` en `app.json`** (`apiUrlWeb` / `apiUrlMobile`)
3. **Valores por defecto** (hardcodeados en `src/utils/constants.ts`)
