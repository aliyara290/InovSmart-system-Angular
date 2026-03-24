export interface CategoryRequest {
  name: string;
  description?: string;
}

export interface CategoryResponse {
  id: string;
  name: string;
}

export interface ProductRequest {
  name: string;
  description?: string;
  price: number;
  sku: string;
  categoryId: string;
  stock: number;
  minStock: number;
  maxStock: number;
}

export interface ProductResponse {
  id: string;
  tenantId: string;
  name: string;
  description: string;
  price: number;
  sku: string;
  productId: string;
  categoryId: string;
}

export interface AdjustStockRequest {
  newQuantityTotal: number;
  reason?: string;
  referenceType: ReferenceType;
  referenceId?: string;
  performedBy: string;
}

export interface ReserveStockRequest {
  quantity: number;
  reason?: string;
  referenceType: ReferenceType;
  referenceId?: string;
  performedBy: string;
}

export interface StockResponse {
  id: string;
  quantityTotal: number;
  quantityReserved: number;
  availableQuantity: number;
  status: StockStatus;
  minStock: number;
  lastUpdatedAt: string;
  productId: string;
}

export interface StockHistoryResponse {
  id: string;
  tenantId: string;
  productId: string;
  movementType: MovementType;
  quantityChange: number;
  quantityBefore: number;
  quantityAfter: number;
  reason: string;
  referenceType: ReferenceType;
  referenceId: string;
  performedBy: string;
}

export enum ReferenceType {
  ORDER = 'ORDER',
  PURCHASE = 'PURCHASE',
  MANUAL = 'MANUAL',
  RETURN = 'RETURN',
  TRANSFER = 'TRANSFER',
}

export enum StockStatus {
  IN_STOCK = 'IN_STOCK',
  LOW_STOCK = 'LOW_STOCK',
  OUT_OF_STOCK = 'OUT_OF_STOCK',
}

export enum MovementType {
  IN = 'IN',
  OUT = 'OUT',
  ADJUSTMENT = 'ADJUSTMENT',
  TRANSFER = 'TRANSFER',
  RETURN = 'RETURN',
}
