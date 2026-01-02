import { publicAxiosInstance } from '../../axiosInstance';

/**
 * Servicios API DELETE para Product Specs
 */

/**
 * Eliminar una ficha técnica
 * @param id - ID único de la ficha técnica (UUID)
 * @returns Promise que se resuelve cuando la ficha técnica es eliminada (204 No Content)
 */
export const deleteProductSpec = async (id: string): Promise<void> => {
  await publicAxiosInstance.delete(`/product-specs/${id}`);
};
