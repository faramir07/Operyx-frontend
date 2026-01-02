import { publicAxiosInstance } from '../../axiosInstance';
import type {
  ProductSpecResponse,
  UpdateProductSpecDto,
} from '../../../modules/product-specs/types';

/**
 * Servicios API PUT para Product Specs
 */

/**
 * Actualizar una ficha técnica existente
 * @param id - ID único de la ficha técnica (UUID)
 * @param updateProductSpecDto - Datos de la ficha técnica a actualizar
 * @returns Ficha técnica actualizada
 */
export const updateProductSpec = async (
  id: string,
  updateProductSpecDto: UpdateProductSpecDto,
): Promise<ProductSpecResponse> => {
  const response = await publicAxiosInstance.put<ProductSpecResponse>(
    `/product-specs/${id}`,
    updateProductSpecDto,
  );
  return response.data;
};
