import { createActionGroup, props } from '@ngrx/store';
import { StockHistoryResponse } from '../../types/inventory.types';

export const HistoryActions = createActionGroup({
  source: 'StockHistory',
  events: {
    'Load History': props<{ productId: string }>(),
    'Load History Success': props<{ entries: StockHistoryResponse[] }>(),
    'Load History Failure': props<{ error: string }>(),
  },
});
