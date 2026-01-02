import { MovementType } from './enums';

/**
 * DTO para crear un nuevo hilo
 */
export interface CreateThreadDto {
  code: string;
  type: string;
  brand: string;
  gauge: string;
  color: string;
  weight?: number; // Opcional en el frontend, se envía 0 por defecto al backend
  minStock: number;
  price: number;
  currentStock?: number;
  description?: string;
  supplierId?: string;
}

/**
 * DTO para actualizar un hilo (todos los campos opcionales)
 */
export type UpdateThreadDto = Partial<CreateThreadDto>;

/**
 * DTO para consultar/filtrar hilos
 */
export interface QueryThreadDto {
  code?: string;
  type?: string;
  brand?: string;
  gauge?: string;
  color?: string;
  supplierId?: string;
  search?: string; // Búsqueda general (código, tipo, marca, color)
  page?: number;
  limit?: number;
}

/**
 * DTO para registrar movimiento de stock
 */
export interface StockMovementDto {
  quantity: number; // Cantidad a mover (decimal con 2 decimales, mínimo 0.01)
  type: MovementType; // 'entry' o 'exit'
  reason?: string; // Motivo del movimiento
}

/**
 * DTO para ajustar/rectificar inventario físico
 */
export interface AdjustStockDto {
  physicalStock: number; // Stock físico real después del conteo (decimal con 2 decimales, mínimo 0)
}
