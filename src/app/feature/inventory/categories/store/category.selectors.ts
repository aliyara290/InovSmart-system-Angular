import { createSelector } from '@ngrx/store';
import { categoryFeature, categoryAdapter } from './category.reducer';

const { selectCategoriesState } = categoryFeature;
const { selectAll, selectEntities } = categoryAdapter.getSelectors();

export const selectAllCategories = createSelector(selectCategoriesState, selectAll);
export const selectCategoryEntities = createSelector(selectCategoriesState, selectEntities);
export const selectCategoryLoading = createSelector(selectCategoriesState, (s) => s.loading);
export const selectCategoryError = createSelector(selectCategoriesState, (s) => s.error);
export const selectSelectedCategoryId = createSelector(selectCategoriesState, (s) => s.selectedCategoryId);
export const selectSelectedCategory = createSelector(
  selectCategoryEntities,
  selectSelectedCategoryId,
  (entities, id) => (id ? entities[id] ?? null : null),
);
