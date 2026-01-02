import { publicAxiosInstance } from '../../axiosInstance';
import type {
  ProductSpecResponse,
  CreateProductSpecDto,
} from '../../../modules/product-specs/types';

/**
 * Servicios API POST para Product Specs
 */

/**
 * Crear una nueva ficha técnica
 * @param createProductSpecDto - Datos de la ficha técnica a crear
 * @returns Ficha técnica creada
 */
export const createProductSpec = async (
  createProductSpecDto: CreateProductSpecDto,
): Promise<ProductSpecResponse> => {
  const response = await publicAxiosInstance.post<ProductSpecResponse>(
    '/product-specs',
    createProductSpecDto,
  );
  return response.data;
};
