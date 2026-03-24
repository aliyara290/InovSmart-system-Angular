import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { ProductRequest, ProductResponse } from '../../types/inventory.types';

export const ProductActions = createActionGroup({
  source: 'Product',
  events: {
    'Load Products': emptyProps(),
    'Load Products Success': props<{ products: ProductResponse[] }>(),
    'Load Products Failure': props<{ error: string }>(),

    'Create Product': props<{ payload: ProductRequest }>(),
    'Create Product Success': props<{ product: ProductResponse }>(),
    'Create Product Failure': props<{ error: string }>(),

    'Update Product': props<{ id: string; payload: ProductRequest }>(),
    'Update Product Success': props<{ product: ProductResponse }>(),
    'Update Product Failure': props<{ error: string }>(),

    'Delete Product': props<{ id: string }>(),
    'Delete Product Success': props<{ id: string }>(),
    'Delete Product Failure': props<{ error: string }>(),

    'Select Product': props<{ id: string | null }>(),
  },
});
