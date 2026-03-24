import { createSelector } from '@ngrx/store';
import { productFeature, productAdapter } from './product.reducer';

const { selectProductsState } = productFeature;
const { selectAll, selectEntities } = productAdapter.getSelectors();

export const selectAllProducts = createSelector(selectProductsState, selectAll);
export const selectProductEntities = createSelector(selectProductsState, selectEntities);
export const selectProductLoading = createSelector(selectProductsState, (s) => s.loading);
export const selectProductError = createSelector(selectProductsState, (s) => s.error);
export const selectSelectedProductId = createSelector(selectProductsState, (s) => s.selectedProductId);
