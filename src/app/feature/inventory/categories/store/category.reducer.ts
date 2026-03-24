import { createFeature, createReducer, on } from '@ngrx/store';
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { CategoryResponse } from '../../types/inventory.types';
import { CategoryActions } from './category.actions';

export interface CategoryState extends EntityState<CategoryResponse> {
  selectedCategoryId: string | null;
  loading: boolean;
  error: string | null;
}

export const categoryAdapter: EntityAdapter<CategoryResponse> =
  createEntityAdapter<CategoryResponse>();

const initialState: CategoryState = categoryAdapter.getInitialState({
  selectedCategoryId: null,
  loading: false,
  error: null,
});

export const categoryFeature = createFeature({
  name: 'categories',
  reducer: createReducer(
    initialState,

    on(CategoryActions.loadCategories, (state) => ({
      ...state,
      loading: true,
      error: null,
    })),
    on(CategoryActions.loadCategoriesSuccess, (state, { categories }) =>
      categoryAdapter.setAll(categories, { ...state, loading: false }),
    ),
    on(CategoryActions.loadCategoriesFailure, (state, { error }) => ({
      ...state,
      loading: false,
      error,
    })),

    on(CategoryActions.createCategorySuccess, (state, { category }) =>
      categoryAdapter.addOne(category, state),
    ),
    on(CategoryActions.updateCategorySuccess, (state, { category }) =>
      categoryAdapter.updateOne({ id: category.id, changes: category }, state),
    ),
    on(CategoryActions.deleteCategorySuccess, (state, { id }) =>
      categoryAdapter.removeOne(id, state),
    ),

    on(CategoryActions.selectCategory, (state, { id }) => ({
      ...state,
      selectedCategoryId: id,
    })),

    on(
      CategoryActions.createCategoryFailure,
      CategoryActions.updateCategoryFailure,
      CategoryActions.deleteCategoryFailure,
      (state, { error }) => ({ ...state, error }),
    ),
  ),
});
