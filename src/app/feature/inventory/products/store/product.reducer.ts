import { createFeature, createReducer, on } from '@ngrx/store';
import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { ProductResponse } from '../../types/inventory.types';
import { ProductActions } from './product.actions';

export interface ProductState extends EntityState<ProductResponse> {
  selectedProductId: string | null;
  loading: boolean;
  error: string | null;
}

export const productAdapter: EntityAdapter<ProductResponse> =
  createEntityAdapter<ProductResponse>();

const initialState: ProductState = productAdapter.getInitialState({
  selectedProductId: null,
  loading: false,
  error: null,
});

export const productFeature = createFeature({
  name: 'products',
  reducer: createReducer(
    initialState,

    on(ProductActions.loadProducts, (state) => ({ ...state, loading: true, error: null })),
    on(ProductActions.loadProductsSuccess, (state, { products }) =>
      productAdapter.setAll(products, { ...state, loading: false }),
    ),
    on(ProductActions.loadProductsFailure, (state, { error }) => ({ ...state, loading: false, error })),

    on(ProductActions.createProductSuccess, (state, { product }) =>
      productAdapter.addOne(product, state),
    ),
    on(ProductActions.updateProductSuccess, (state, { product }) =>
      productAdapter.updateOne({ id: product.id, changes: product }, state),
    ),
    on(ProductActions.deleteProductSuccess, (state, { id }) =>
      productAdapter.removeOne(id, state),
    ),

    on(ProductActions.selectProduct, (state, { id }) => ({ ...state, selectedProductId: id })),

    on(
      ProductActions.createProductFailure,
      ProductActions.updateProductFailure,
      ProductActions.deleteProductFailure,
      (state, { error }) => ({ ...state, error }),
    ),
  ),
});
