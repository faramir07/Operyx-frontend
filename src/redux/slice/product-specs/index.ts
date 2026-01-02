/**
 * Exportaciones centralizadas del slice de Product Specs
 */

export { default } from './product-specs.slice';
export { default as productSpecsReducer } from './product-specs.slice';
export {
  clearSelectedProductSpec,
  clearError,
  clearAllErrors,
  updateProductSpecInList,
  removeProductSpecFromList,
} from './product-specs.slice';

export {
  fetchProductSpecsAsync,
  fetchProductSpecByIdAsync,
  createProductSpecAsync,
  updateProductSpecAsync,
  deleteProductSpecAsync,
} from './product-specs.thunks';
