export type StockMovementType =
  | "SALE"
  | "RETURN"
  | "RESTOCK"
  | "ADJUSTMENT"
  | "TRANSFER";

export interface Store {
  id: string;
  name: string;
  address: string;
  phone: string;
  isActive: boolean;
  timezone: string;
}

export interface Inventory {
  id: string;
  productId: string;
  variantId?: string;
  storeId: string;
  quantity: number;
  reorderLevel: number;
  reorderQty: number;
  lastRestockedAt?: Date;
}

export interface StockMovement {
  id: string;
  productId: string;
  storeId: string;
  movementType: StockMovementType;
  quantity: number;
  referenceId?: string;
  referenceType?: string;
  notes?: string;
  createdBy: string;
  createdAt: Date;
}

export interface Supplier {
  id: string;
  name: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
  address?: string;
  paymentTerms?: string;
  isActive: boolean;
}

export interface PurchaseOrder {
  id: string;
  supplierId: string;
  status: "DRAFT" | "SENT" | "RECEIVED" | "CANCELLED";
  totalAmount: number;
  expectedDelivery?: Date;
  receivedAt?: Date;
  notes?: string;
  createdBy: string;
  items: PurchaseOrderItem[];
}

export interface PurchaseOrderItem {
  id: string;
  purchaseOrderId: string;
  productId: string;
  quantity: number;
  unitCost: number;
  receivedQty: number;
}
