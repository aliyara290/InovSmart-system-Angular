import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { AdjustStockRequest, ReserveStockRequest, StockResponse } from '../../types/inventory.types';

export const StockActions = createActionGroup({
  source: 'Stock',
  events: {
    'Load Stocks': emptyProps(),
    'Load Stocks Success': props<{ stocks: StockResponse[] }>(),
    'Load Stocks Failure': props<{ error: string }>(),

    'Load Stock By Product': props<{ productId: string }>(),
    'Load Stock By Product Success': props<{ stock: StockResponse }>(),
    'Load Stock By Product Failure': props<{ error: string }>(),

    'Adjust Stock': props<{ productId: string; payload: AdjustStockRequest }>(),
    'Adjust Stock Success': props<{ stock: StockResponse }>(),
    'Adjust Stock Failure': props<{ error: string }>(),

    'Reserve Stock': props<{ productId: string; payload: ReserveStockRequest }>(),
    'Reserve Stock Success': props<{ stock: StockResponse }>(),
    'Reserve Stock Failure': props<{ error: string }>(),

    'Release Stock': props<{ productId: string; payload: ReserveStockRequest }>(),
    'Release Stock Success': props<{ stock: StockResponse }>(),
    'Release Stock Failure': props<{ error: string }>(),
  },
});
