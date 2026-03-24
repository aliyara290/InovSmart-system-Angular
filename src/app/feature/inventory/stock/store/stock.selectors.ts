import { createSelector } from '@ngrx/store';
import { stockFeature, stockAdapter } from './stock.reducer';

const { selectStocksState } = stockFeature;
const { selectAll, selectEntities } = stockAdapter.getSelectors();

export const selectAllStocks = createSelector(selectStocksState, selectAll);
export const selectStockEntities = createSelector(selectStocksState, selectEntities);
export const selectStockLoading = createSelector(selectStocksState, (s) => s.loading);
export const selectStockError = createSelector(selectStocksState, (s) => s.error);
export const selectStockByProductId = (productId: string) =>
  createSelector(selectStockEntities, (entities) => entities[productId] ?? null);
