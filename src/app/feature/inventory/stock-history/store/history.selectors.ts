import { createSelector } from '@ngrx/store';
import { historyFeature } from './history.reducer';

export const selectHistoryEntries = createSelector(historyFeature.selectStockHistoryState, (s) => s.entries);
export const selectHistoryLoading = createSelector(historyFeature.selectStockHistoryState, (s) => s.loading);
export const selectHistoryError = createSelector(historyFeature.selectStockHistoryState, (s) => s.error);
