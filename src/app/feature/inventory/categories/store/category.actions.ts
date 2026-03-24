import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { CategoryRequest, CategoryResponse } from '../../types/inventory.types';

export const CategoryActions = createActionGroup({
  source: 'Category',
  events: {
    'Load Categories': emptyProps(),
    'Load Categories Success': props<{ categories: CategoryResponse[] }>(),
    'Load Categories Failure': props<{ error: string }>(),

    'Create Category': props<{ payload: CategoryRequest }>(),
    'Create Category Success': props<{ category: CategoryResponse }>(),
    'Create Category Failure': props<{ error: string }>(),

    'Update Category': props<{ id: string; payload: CategoryRequest }>(),
    'Update Category Success': props<{ category: CategoryResponse }>(),
    'Update Category Failure': props<{ error: string }>(),

    'Delete Category': props<{ id: string }>(),
    'Delete Category Success': props<{ id: string }>(),
    'Delete Category Failure': props<{ error: string }>(),

    'Select Category': props<{ id: string | null }>(),
  },
});
