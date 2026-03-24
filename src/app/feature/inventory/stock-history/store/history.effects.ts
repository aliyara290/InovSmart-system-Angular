import { inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, exhaustMap, map, of } from 'rxjs';
import { HistoryActions } from './history.actions';
import { StockHistoryService } from '../services/stock-history.service';

export const loadHistory$ = createEffect(
  (actions$ = inject(Actions), svc = inject(StockHistoryService)) =>
    actions$.pipe(
      ofType(HistoryActions.loadHistory),
      exhaustMap(({ productId }) =>
        svc.getByProduct(productId).pipe(
          map((entries) => HistoryActions.loadHistorySuccess({ entries })),
          catchError((err) =>
            of(HistoryActions.loadHistoryFailure({ error: err?.error?.message ?? 'Failed to load history' })),
          ),
        ),
      ),
    ),
  { functional: true },
);
