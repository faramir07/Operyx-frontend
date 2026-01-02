import { Thread } from '../../threads/types';
import { Size } from './enums';

/**
 * Ficha Técnica (Product Spec) - Especificaciones técnicas de las medias
 */
export interface ProductSpec {
  id: string;
  code: string; // Código único de la ficha técnica
  fileName: string; // Nombre del archivo de la ficha técnica
  size: Size; // Talla de la media
  elasticThreadId?: string; // ID del hilo elástico utilizado
  lycraThreadId?: string; // ID del hilo lycra utilizado
  baseThreadId?: string; // ID del hilo base principal utilizado
  elasticThread?: Thread; // Hilo elástico completo (cuando viene en relaciones)
  lycraThread?: Thread; // Hilo lycra completo (cuando viene en relaciones)
  baseThread?: Thread; // Hilo base completo (cuando viene en relaciones)
  density1_2: number; // Densidad 1,2: Inicio/Transferencia (10-50)
  density3: number; // Densidad 3: Puño/Transferencia y pierna con elástico (10-50)
  density4: number; // Densidad 4: Pierna lisa/Pie (10-50)
  density5: number; // Densidad 5: Talón y puntera/Prepuntera (10-50)
  density6: number; // Densidad 6: Guía (para cerrar) (10-50)
  density7: number; // Densidad 7: Desperdicio (10-50)
  estimatedTime: number; // Tiempo estimado de elaboración en segundos
  weight: number; // Peso del par de medias terminado en kilogramos (decimal con 4 decimales)
  elasticThreadPercentage?: number; // Porcentaje de hilo elástico (0-100, decimal con 2 decimales)
  lycraThreadPercentage?: number; // Porcentaje de hilo lycra (0-100, decimal con 2 decimales)
  baseThreadPercentage?: number; // Porcentaje de hilo base (0-100, decimal con 2 decimales)
  notes?: string; // Notas adicionales
  createdAt: string; // Fecha de creación
  updatedAt: string; // Fecha de última actualización
}
