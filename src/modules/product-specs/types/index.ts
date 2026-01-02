/**
 * Exportaciones centralizadas de tipos para el módulo Product Specs
 */

// Enums
export { Size } from './enums';
export type { Size as SizeEnum } from './enums';

// Tipos base
export type { ProductSpec } from './product-spec.types';

// DTOs
export type {
  CreateProductSpecDto,
  UpdateProductSpecDto,
  QueryProductSpecDto,
} from './dto.types';

// Respuestas de API
export type {
  ProductSpecResponse,
  ProductSpecsListResponse,
  ProductSpecsListResponseData,
} from './api-response.types';
