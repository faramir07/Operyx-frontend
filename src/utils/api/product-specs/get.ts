import { publicAxiosInstance } from '../../axiosInstance';
import type {
  ProductSpecsListResponse,
  ProductSpecResponse,
  QueryProductSpecDto,
} from '../../../modules/product-specs/types';

/**
 * Servicios API GET para Product Specs
 */

/**
 * Listar todas las fichas técnicas con filtros y paginación
 * @param queryParams - Parámetros de consulta (filtros, paginación, búsqueda)
 * @returns Lista paginada de fichas técnicas
 */
export const getProductSpecs = async (
  queryParams?: QueryProductSpecDto,
): Promise<ProductSpecsListResponse> => {
  const response = await publicAxiosInstance.get<ProductSpecsListResponse>(
    '/product-specs',
    {
      params: queryParams,
    },
  );
  return response.data;
};

/**
 * Obtener una ficha técnica por ID
 * @param id - ID único de la ficha técnica (UUID)
 * @returns Ficha técnica encontrada
 */
export const getProductSpecById = async (
  id: string,
): Promise<ProductSpecResponse> => {
  const response = await publicAxiosInstance.get<ProductSpecResponse>(
    `/product-specs/${id}`,
  );
  return response.data;
};
