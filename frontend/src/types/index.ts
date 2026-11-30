/** Shared frontend types — mirrors backend types in src/types/ */

/** Health check response */
export interface HealthStatus {
  status: 'healthy' | 'degraded' | 'unhealthy';
  timestamp: string;
  version: string;
  uptime: number;
}

/** Phase status for the home dashboard */
export interface PhaseInfo {
  phase: number;
  title: string;
  description: string;
  status: 'complete' | 'current' | 'upcoming';
  features: string[];
}

export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'SHIPPED' | 'CANCELLED';
export interface Order {
  orderId: string;
  customerId: string;
  productId: string;
  quantity: number;
  status: OrderStatus;
  totalAmount: number;
  createdAt: string;
  updatedAt: string;
}
export interface Inventory {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  updatedAt: string;
}
export interface CreateOrderInput { productId: string; quantity: number }
export interface UpdateInventoryInput { productName: string; quantity: number; price: number }
