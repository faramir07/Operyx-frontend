import { ProductSpec } from './product-spec.types';
import { ApiResponse } from '../../../types/api.types';

/**
 * Respuesta de una sola ficha técnica
 */
export type ProductSpecResponse = ApiResponse<ProductSpec>;

/**
 * Respuesta de lista paginada de fichas técnicas
 * Nota: El backend devuelve { items, total, page, limit, totalPages }
 * pero el interceptor lo envuelve en { success: true, data: {...} }
 */
export interface ProductSpecsListResponseData {
  items: ProductSpec[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export type ProductSpecsListResponse =
  ApiResponse<ProductSpecsListResponseData>;
