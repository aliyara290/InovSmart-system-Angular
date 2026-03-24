import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, exhaustMap, map, of } from 'rxjs';
import { StockActions } from './stock.actions';
import { StockService } from '../services/stock.service';

export const loadStocks$ = createEffect(
  (actions$ = inject(Actions), svc = inject(StockService)) =>
    actions$.pipe(
      ofType(StockActions.loadStocks),
      exhaustMap(() =>
        svc.getAll().pipe(
          map((stocks) => StockActions.loadStocksSuccess({ stocks })),
          catchError((err) => of(StockActions.loadStocksFailure({ error: err?.error?.message ?? 'Failed to load stocks' }))),
        ),
      ),
    ),
  { functional: true },
);

export const loadStockByProduct$ = createEffect(
  (actions$ = inject(Actions), svc = inject(StockService)) =>
    actions$.pipe(
      ofType(StockActions.loadStockByProduct),
      exhaustMap(({ productId }) =>
        svc.getByProduct(productId).pipe(
          map((stock) => StockActions.loadStockByProductSuccess({ stock })),
          catchError((err) => of(StockActions.loadStockByProductFailure({ error: err?.error?.message ?? 'Failed to load stock' }))),
        ),
      ),
    ),
  { functional: true },
);

export const adjustStock$ = createEffect(
  (actions$ = inject(Actions), svc = inject(StockService)) =>
    actions$.pipe(
      ofType(StockActions.adjustStock),
      exhaustMap(({ productId, payload }) =>
        svc.adjust(productId, payload).pipe(
          map((stock) => StockActions.adjustStockSuccess({ stock })),
          catchError((err) => of(StockActions.adjustStockFailure({ error: err?.error?.message ?? 'Adjust stock failed' }))),
        ),
      ),
    ),
  { functional: true },
);

export const reserveStock$ = createEffect(
  (actions$ = inject(Actions), svc = inject(StockService)) =>
    actions$.pipe(
      ofType(StockActions.reserveStock),
      exhaustMap(({ productId, payload }) =>
        svc.reserve(productId, payload).pipe(
          map((stock) => StockActions.reserveStockSuccess({ stock })),
          catchError((err) => of(StockActions.reserveStockFailure({ error: err?.error?.message ?? 'Reserve stock failed' }))),
        ),
      ),
    ),
  { functional: true },
);

export const releaseStock$ = createEffect(
  (actions$ = inject(Actions), svc = inject(StockService)) =>
    actions$.pipe(
      ofType(StockActions.releaseStock),
      exhaustMap(({ productId, payload }) =>
        svc.release(productId, payload).pipe(
          map((stock) => StockActions.releaseStockSuccess({ stock })),
          catchError((err) => of(StockActions.releaseStockFailure({ error: err?.error?.message ?? 'Release stock failed' }))),
        ),
      ),
    ),
  { functional: true },
);
