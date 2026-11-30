'use client';
import * as React from 'react';
import { useParams } from 'next/navigation';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Snackbar from '@mui/material/Snackbar';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import AuthGuard from '@/components/auth/auth-guard';
import { useAuth } from '@/components/auth/auth-provider';
import LoadState from '@/components/common/load-state';
import OrderStatusBadge from '@/components/orders/order-status-badge';
import StatusUpdateModal, { transitions } from '@/components/orders/status-update-modal';
import { errorMessage, getOrder, updateOrderStatus } from '@/lib/api-client';
import type { Order, OrderStatus } from '@/types';

function OrderDetail({ id }: { id: string }) {
  const { getToken } = useAuth();
  const [order, setOrder] = React.useState<Order>();
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');
  const [open, setOpen] = React.useState(false);
  const [busy, setBusy] = React.useState(false);
  const [message, setMessage] = React.useState('');
  React.useEffect(() => {
    if (new URLSearchParams(window.location.search).has('created')) setMessage('Order created.');
    let active = true;
    getToken().then((token) => getOrder(id, token)).then((data) => { if (active) setOrder(data); })
      .catch((err) => { if (active) setError(errorMessage(err)); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id, getToken]);
  async function update(status: OrderStatus) {
    setBusy(true); setError('');
    try { setOrder(await updateOrderStatus(id, status, await getToken())); setOpen(false); setMessage('Order status updated.'); }
    catch (err) { setOpen(false); setError(errorMessage(err)); }
    finally { setBusy(false); }
  }
  return <Stack spacing={2}>
    <Typography variant="h4">Order details</Typography>
    <LoadState loading={loading} error={error} />
    {order && <>
      <Typography>Order ID: {order.orderId}</Typography><Typography>Customer ID: {order.customerId}</Typography>
      <Typography>Product ID: {order.productId}</Typography><Typography>Quantity: {order.quantity}</Typography>
      <Typography>Total: {order.totalAmount.toFixed(2)}</Typography><Typography>Created: {new Date(order.createdAt).toLocaleString()}</Typography>
      <Typography>Updated: {new Date(order.updatedAt).toLocaleString()}</Typography>
      <div><OrderStatusBadge status={order.status} /></div>
      <div><Button variant="contained" onClick={() => setOpen(true)} disabled={!transitions[order.status].length}>Update status</Button></div>
      <StatusUpdateModal status={order.status} open={open} busy={busy} onClose={() => setOpen(false)} onUpdate={update} />
    </>}
    <Snackbar open={!!message} autoHideDuration={4000} onClose={() => setMessage('')}><Alert severity="success" onClose={() => setMessage('')}>{message}</Alert></Snackbar>
  </Stack>;
}
export default function Page() {
  const { orderId } = useParams<{ orderId: string }>();
  return <AuthGuard><OrderDetail id={orderId} /></AuthGuard>;
}
