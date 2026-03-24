export enum SupplierStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE'
}

export enum OrderStatus {
  CREATED = 'CREATED',
  SENT = 'SENT',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED'
}

export interface CreateSupplierRequest {
  name: string;
  contactEmail?: string;
  phone?: string;
  address?: string;
}

export interface UpdateSupplierRequest {
  name: string;
  contactEmail?: string;
  phone?: string;
  address?: string;
}

export interface SupplierResponse {
  id: string;
  name: string;
  contactEmail: string;
  phone: string;
  address: string;
  status: SupplierStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateOrderItemRequest {
  productId: string;
  quantity: number;
  unitPrice: number;
}

export interface CreateOrderRequest {
  supplierId: string;
  notes?: string;
  items: CreateOrderItemRequest[];
}

export interface OrderItemResponse {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
  deliveredQuantity: number;
}

export interface OrderResponse {
  id: string;
  orderNumber: string;
  supplierId: string;
  supplierName: string;
  status: OrderStatus;
  notes: string;
  totalExcludingTax: number;
  totalTTC: number;
  createdBy: string;
  items: OrderItemResponse[];
  createdAt: string;
  updatedAt: string;
}

export interface UpdateOrderStatusRequest {
  status: OrderStatus;
}

export interface LowStockProductResponse {
  productId: string;
  productName: string;
  currentStock: number;
  minStock: number;
  stockStatus: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  sku: string;
  categoryId: string;
  description?: string;
  tenantId: string;
}
