import { createFeature, createReducer, on } from '@ngrx/store';
import { StockHistoryResponse } from '../../types/inventory.types';
import { HistoryActions } from './history.actions';

export interface HistoryState {
  entries: StockHistoryResponse[];
  loading: boolean;
  error: string | null;
}

const initialState: HistoryState = {
  entries: [],
  loading: false,
  error: null,
};

export const historyFeature = createFeature({
  name: 'stockHistory',
  reducer: createReducer(
    initialState,
    on(HistoryActions.loadHistory, (state) => ({ ...state, loading: true, error: null, entries: [] })),
    on(HistoryActions.loadHistorySuccess, (state, { entries }) => ({ ...state, loading: false, entries })),
    on(HistoryActions.loadHistoryFailure, (state, { error }) => ({ ...state, loading: false, error })),
  ),
});
