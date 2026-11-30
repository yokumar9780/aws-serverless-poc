import Chip from '@mui/material/Chip';
import type { OrderStatus } from '@/types';

const colors: Record<OrderStatus, 'warning' | 'success' | 'info' | 'error'> = {
  PENDING: 'warning', CONFIRMED: 'success', SHIPPED: 'info', CANCELLED: 'error',
};
export default function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return <Chip label={status} color={colors[status]} size="small" />;
}
