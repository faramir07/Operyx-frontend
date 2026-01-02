import { Thread, ThreadWithStockAlert } from './thread.types';
import { ApiResponse, PaginatedResponse } from '../../../types/api.types';

/**
 * Respuesta de un solo hilo
 */
export type ThreadResponse = ApiResponse<Thread>;

/**
 * Respuesta de lista paginada de hilos
 * Nota: El backend devuelve { items, total, page, limit, totalPages }
 * pero el interceptor lo envuelve en { success: true, data: {...} }
 */
export interface ThreadsListResponseData {
  items: Thread[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export type ThreadsListResponse = ApiResponse<ThreadsListResponseData>;

/**
 * Respuesta del ajuste de stock
 */
export interface AdjustStockResponseData {
  thread: Thread;
  difference: number; // Diferencia en kg (positivo = sobrante, negativo = faltante)
  differencePercentage: number; // Porcentaje de diferencia respecto al stock anterior
  differenceWeight: number; // Peso de la diferencia en kg (valor absoluto)
}

export type AdjustStockResponse = ApiResponse<AdjustStockResponseData>;
