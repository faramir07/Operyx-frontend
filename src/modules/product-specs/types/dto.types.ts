import { Size } from './enums';

/**
 * DTO para crear una nueva ficha técnica
 */
export interface CreateProductSpecDto {
  code: string; // Código único de la ficha técnica (máximo 50 caracteres)
  fileName: string; // Nombre del archivo de la ficha técnica (máximo 255 caracteres)
  size: Size; // Talla de la media
  elasticThreadId?: string; // ID del hilo elástico utilizado (UUID, opcional)
  lycraThreadId?: string; // ID del hilo lycra utilizado (UUID, opcional)
  baseThreadId?: string; // ID del hilo base principal utilizado (UUID, opcional)
  density1_2: number; // Densidad 1,2: Inicio/Transferencia (10-50)
  density3: number; // Densidad 3: Puño/Transferencia y pierna con elástico (10-50)
  density4: number; // Densidad 4: Pierna lisa/Pie (10-50)
  density5: number; // Densidad 5: Talón y puntera/Prepuntera (10-50)
  density6: number; // Densidad 6: Guía (para cerrar) (10-50)
  density7: number; // Densidad 7: Desperdicio (10-50)
  estimatedTime: number; // Tiempo estimado de elaboración en segundos (mínimo 0)
  weight: number; // Peso del par de medias terminado en kilogramos (mínimo 0, decimal con 4 decimales)
  elasticThreadPercentage?: number; // Porcentaje de hilo elástico (0-100, opcional, decimal con 2 decimales)
  lycraThreadPercentage?: number; // Porcentaje de hilo lycra (0-100, opcional, decimal con 2 decimales)
  baseThreadPercentage?: number; // Porcentaje de hilo base (0-100, opcional, decimal con 2 decimales)
  notes?: string; // Notas adicionales (opcional)
}

/**
 * DTO para actualizar una ficha técnica (todos los campos opcionales)
 */
export type UpdateProductSpecDto = Partial<CreateProductSpecDto>;

/**
 * DTO para consultar/filtrar fichas técnicas
 */
export interface QueryProductSpecDto {
  code?: string; // Filtrar por código de ficha técnica
  fileName?: string; // Filtrar por nombre de archivo
  size?: Size; // Filtrar por talla
  elasticThreadId?: string; // Filtrar por ID del hilo elástico (UUID)
  lycraThreadId?: string; // Filtrar por ID del hilo lycra (UUID)
  baseThreadId?: string; // Filtrar por ID del hilo base (UUID)
  search?: string; // Búsqueda general (código, nombre de archivo)
  page?: number; // Número de página para paginación (mínimo 1)
  limit?: number; // Límite de resultados por página (1-100)
}
