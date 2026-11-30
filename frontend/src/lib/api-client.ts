import { API_URL } from './constants';
import type { CreateOrderInput, Inventory, Order, OrderStatus, UpdateInventoryInput } from '@/types';

export class ApiError extends Error {
  constructor(public statusCode: number, message: string) {
    super(message);
    this.name = 'ApiError';
  }
}

async function request<T>(path: string, token: string, init: RequestInit = {}): Promise<T> {
  if (!API_URL) throw new Error('NEXT_PUBLIC_API_URL is not configured.');
  const response = await fetch(`${API_URL.replace(/\/+$/, '')}${path}`, {
    ...init,
    cache: 'no-store',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}`, ...init.headers },
  });
  if (!response.ok) {
    if (response.status === 401 && typeof window !== 'undefined') {
      window.dispatchEvent(new Event('session-expired'));
    }
    const body: unknown = await response.json().catch(() => null);
    const message = body && typeof body === 'object' && 'message' in body && typeof body.message === 'string'
      ? body.message : `Request failed (${response.status}).`;
    throw new ApiError(response.status, message);
  }
  return response.json() as Promise<T>;
}

export const getOrder = (id: string, token: string) => request<Order>(`/orders/${encodeURIComponent(id)}`, token);
export const listOrders = (token: string) => request<Order[]>('/orders', token);
export const createOrder = (input: CreateOrderInput, token: string) =>
  request<Order>('/orders', token, { method: 'POST', body: JSON.stringify(input) });
export const updateOrderStatus = (id: string, status: OrderStatus, token: string) =>
  request<Order>(`/orders/${encodeURIComponent(id)}/status`, token, { method: 'PUT', body: JSON.stringify({ status }) });
export const getInventory = (id: string, token: string) => request<Inventory>(`/inventory/${encodeURIComponent(id)}`, token);
export const updateInventory = (id: string, input: UpdateInventoryInput, token: string) =>
  request<Inventory>(`/inventory/${encodeURIComponent(id)}`, token, { method: 'PUT', body: JSON.stringify(input) });
export const listInventory = (token: string, cursor?: string) =>
  request<{ items: Inventory[]; nextCursor: string | null }>(
    `/inventory${cursor ? `?cursor=${encodeURIComponent(cursor)}` : ''}`, token,
  );

export async function allInventory(token: string): Promise<Inventory[]> {
  const items: Inventory[] = [];
  let cursor: string | null = null;
  do {
    const page: { items: Inventory[]; nextCursor: string | null } = await listInventory(token, cursor ?? undefined);
    items.push(...page.items);
    cursor = page.nextCursor;
  } while (cursor);
  return items;
}

export const errorMessage = (error: unknown) =>
  error instanceof Error ? error.message : 'An unexpected error occurred.';
