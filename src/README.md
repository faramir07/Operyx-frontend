# Funcionalidades de la Aplicación Operyx

Este documento describe las funcionalidades disponibles en la aplicación móvil Operyx para gestión de producción de fábrica de medias.

## 📱 Módulos de la Aplicación

### Inventario de Materia Prima

- **Descripción:** Gestión y consulta del inventario de hilos y materiales.

- **Funcionalidades:**
  - Consulta de materiales disponibles
  - Búsqueda de materiales por código, tipo, marca, color
  - Visualización de stock actual y stock mínimo
  - Alertas visuales de stock bajo
  - Registro de entrada de materiales
  - Registro de salida de materiales
  - Historial de movimientos de inventario
  - Consulta de precios y detalles de materiales

---

### Fichas Técnicas

- **Descripción:** Consulta y gestión de especificaciones técnicas de modelos de medias.

- **Funcionalidades:**
  - Consulta de fichas técnicas por modelo
  - Visualización de materiales requeridos por modelo
  - Búsqueda por modelo, talla, color
  - Visualización de especificaciones (tallas, medidas, colores)
  - Consulta de tiempos estimados de producción
  - Creación y edición de fichas técnicas (si aplica según rol)

---

### Órdenes de Producción

- **Descripción:** Gestión de órdenes de producción con seguimiento de estado.

- **Funcionalidades:**
  - Creación de nuevas órdenes de producción
  - Consulta de órdenes pendientes, en producción, completadas
  - Visualización de detalles de orden (modelo, cantidad, fechas)
  - Cambio de estado de órdenes
  - Cancelación de órdenes
  - Filtrado y búsqueda de órdenes
  - Visualización de materiales necesarios por orden
  - Priorización de órdenes

---

### Control de Producción

- **Descripción:** Registro y seguimiento de producción en tiempo real.

- **Funcionalidades:**
  - Registro de producción diaria
  - Actualización de unidades producidas
  - Visualización de avance de producción (producido vs programado)
  - Registro de tiempos de producción
  - Consulta de producción por orden
  - Visualización de eficiencia de producción
  - Actualización de estado de producción

---

### Gestión de Pérdidas

- **Descripción:** Registro y consulta de pérdidas durante la producción.

- **Funcionalidades:**
  - Registro de pérdidas por orden de producción
  - Selección de tipo de pérdida (cortes, defectos, desperdicio)
  - Registro de cantidad de material perdido
  - Registro de causas de pérdidas
  - Visualización de porcentaje de pérdida por orden
  - Consulta de historial de pérdidas
  - Alertas cuando pérdidas superan umbral configurado
  - Filtrado de pérdidas por tipo, orden, fecha

---

### Reportes

- **Descripción:** Visualización de reportes y análisis de producción.

- **Funcionalidades:**
  - Reporte de producción diaria
  - Reporte de producción semanal
  - Reporte de producción mensual
  - Reporte de pérdidas y mermas
  - Reporte de inventario de materiales
  - Reporte de órdenes completadas vs pendientes
  - Reporte de consumo de materiales
  - Reporte de eficiencia de producción
  - Visualización de gráficos y estadísticas
  - Filtrado de reportes por fechas y criterios

---

## 🔗 Integración entre Funcionalidades

Las funcionalidades se comunican entre sí para proporcionar una experiencia integrada:

- Al crear una orden de producción, se consulta el inventario para verificar disponibilidad de materiales
- Las fichas técnicas se aplican automáticamente al crear órdenes
- El control de producción actualiza el estado de las órdenes
- Las pérdidas se registran asociadas a órdenes de producción
- Los reportes consolidan información de todas las funcionalidades

Esta arquitectura permite:

- Navegación fluida entre funcionalidades relacionadas
- Datos actualizados en tiempo real
- Experiencia de usuario consistente
- Escalabilidad para agregar nuevas funcionalidades
