import { createFeature, createReducer, on } from '@ngrx/store';
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { StockResponse } from '../../types/inventory.types';
import { StockActions } from './stock.actions';

export interface StockState extends EntityState<StockResponse> {
  loading: boolean;
  error: string | null;
}

export const stockAdapter: EntityAdapter<StockResponse> = createEntityAdapter<StockResponse>({
  selectId: (stock) => stock.productId,
});

const initialState: StockState = stockAdapter.getInitialState({
  loading: false,
  error: null,
});

export const stockFeature = createFeature({
  name: 'stocks',
  reducer: createReducer(
    initialState,

    on(StockActions.loadStocks, (state) => ({ ...state, loading: true, error: null })),
    on(StockActions.loadStocksSuccess, (state, { stocks }) =>
      stockAdapter.setAll(stocks, { ...state, loading: false }),
    ),
    on(StockActions.loadStocksFailure, (state, { error }) => ({ ...state, loading: false, error })),

    on(StockActions.loadStockByProduct, (state) => ({ ...state, loading: true })),
    on(StockActions.loadStockByProductSuccess, (state, { stock }) =>
      stockAdapter.upsertOne(stock, { ...state, loading: false }),
    ),
    on(StockActions.loadStockByProductFailure, (state, { error }) => ({ ...state, loading: false, error })),

    on(StockActions.adjustStockSuccess, (state, { stock }) =>
      stockAdapter.upsertOne(stock, state),
    ),
    on(StockActions.reserveStockSuccess, (state, { stock }) =>
      stockAdapter.upsertOne(stock, state),
    ),
    on(StockActions.releaseStockSuccess, (state, { stock }) =>
      stockAdapter.upsertOne(stock, state),
    ),

    on(
      StockActions.adjustStockFailure,
      StockActions.reserveStockFailure,
      StockActions.releaseStockFailure,
      (state, { error }) => ({ ...state, error }),
    ),
  ),
});
