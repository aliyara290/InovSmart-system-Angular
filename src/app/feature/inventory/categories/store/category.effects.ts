import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, exhaustMap, map, of } from 'rxjs';
import { CategoryActions } from './category.actions';
import { CategoryService } from '../services/category.service';

export const loadCategories$ = createEffect(
  (actions$ = inject(Actions), svc = inject(CategoryService)) =>
    actions$.pipe(
      ofType(CategoryActions.loadCategories),
      exhaustMap(() =>
        svc.getAll().pipe(
          map((categories) => CategoryActions.loadCategoriesSuccess({ categories })),
          catchError((err) =>
            of(CategoryActions.loadCategoriesFailure({ error: err?.error?.message ?? 'Failed to load categories' })),
          ),
        ),
      ),
    ),
  { functional: true },
);

export const createCategory$ = createEffect(
  (actions$ = inject(Actions), svc = inject(CategoryService)) =>
    actions$.pipe(
      ofType(CategoryActions.createCategory),
      exhaustMap(({ payload }) =>
        svc.create(payload).pipe(
          map((category) => CategoryActions.createCategorySuccess({ category })),
          catchError((err) =>
            of(CategoryActions.createCategoryFailure({ error: err?.error?.message ?? 'Failed to create category' })),
          ),
        ),
      ),
    ),
  { functional: true },
);

export const updateCategory$ = createEffect(
  (actions$ = inject(Actions), svc = inject(CategoryService)) =>
    actions$.pipe(
      ofType(CategoryActions.updateCategory),
      exhaustMap(({ id, payload }) =>
        svc.update(id, payload).pipe(
          map((category) => CategoryActions.updateCategorySuccess({ category })),
          catchError((err) =>
            of(CategoryActions.updateCategoryFailure({ error: err?.error?.message ?? 'Failed to update category' })),
          ),
        ),
      ),
    ),
  { functional: true },
);

export const deleteCategory$ = createEffect(
  (actions$ = inject(Actions), svc = inject(CategoryService)) =>
    actions$.pipe(
      ofType(CategoryActions.deleteCategory),
      exhaustMap(({ id }) =>
        svc.delete(id).pipe(
          map(() => CategoryActions.deleteCategorySuccess({ id })),
          catchError((err) =>
            of(CategoryActions.deleteCategoryFailure({ error: err?.error?.message ?? 'Failed to delete category' })),
          ),
        ),
      ),
    ),
  { functional: true },
);
