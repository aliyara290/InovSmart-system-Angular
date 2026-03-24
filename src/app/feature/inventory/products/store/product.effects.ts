import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, exhaustMap, map, of } from 'rxjs';
import { ProductActions } from './product.actions';
import { ProductService } from '../services/product.service';

export const loadProducts$ = createEffect(
  (actions$ = inject(Actions), svc = inject(ProductService)) =>
    actions$.pipe(
      ofType(ProductActions.loadProducts),
      exhaustMap(() =>
        svc.getAll().pipe(
          map((products) => ProductActions.loadProductsSuccess({ products })),
          catchError((err) => of(ProductActions.loadProductsFailure({ error: err?.error?.message ?? 'Failed to load products' }))),
        ),
      ),
    ),
  { functional: true },
);

export const createProduct$ = createEffect(
  (actions$ = inject(Actions), svc = inject(ProductService)) =>
    actions$.pipe(
      ofType(ProductActions.createProduct),
      exhaustMap(({ payload }) =>
        svc.create(payload).pipe(
          map((product) => ProductActions.createProductSuccess({ product })),
          catchError((err) => of(ProductActions.createProductFailure({ error: err?.error?.message ?? 'Failed to create product' }))),
        ),
      ),
    ),
  { functional: true },
);

export const updateProduct$ = createEffect(
  (actions$ = inject(Actions), svc = inject(ProductService)) =>
    actions$.pipe(
      ofType(ProductActions.updateProduct),
      exhaustMap(({ id, payload }) =>
        svc.update(id, payload).pipe(
          map((product) => ProductActions.updateProductSuccess({ product })),
          catchError((err) => of(ProductActions.updateProductFailure({ error: err?.error?.message ?? 'Failed to update product' }))),
        ),
      ),
    ),
  { functional: true },
);

export const deleteProduct$ = createEffect(
  (actions$ = inject(Actions), svc = inject(ProductService)) =>
    actions$.pipe(
      ofType(ProductActions.deleteProduct),
      exhaustMap(({ id }) =>
        svc.delete(id).pipe(
          map(() => ProductActions.deleteProductSuccess({ id })),
          catchError((err) => of(ProductActions.deleteProductFailure({ error: err?.error?.message ?? 'Failed to delete product' }))),
        ),
      ),
    ),
  { functional: true },
);
