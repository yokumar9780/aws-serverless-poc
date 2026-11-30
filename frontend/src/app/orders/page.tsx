'use client';
import * as React from 'react';
import Link from 'next/link';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import AuthGuard from '@/components/auth/auth-guard';
import { useAuth } from '@/components/auth/auth-provider';
import LoadState from '@/components/common/load-state';
import OrderTable from '@/components/orders/order-table';
import { errorMessage, listOrders } from '@/lib/api-client';
import type { Order } from '@/types';

function Orders() {
  const { getToken } = useAuth();
  const [orders, setOrders] = React.useState<Order[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');
  React.useEffect(() => {
    let active = true;
    getToken().then(listOrders).then((data) => { if (active) setOrders(data); })
      .catch((err) => { if (active) setError(errorMessage(err)); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [getToken]);
  return <Stack spacing={2}>
    <Stack direction="row" justifyContent="space-between" alignItems="center"><Typography variant="h4">Orders</Typography><Button component={Link} href="/orders/new" variant="contained">New order</Button></Stack>
    <LoadState loading={loading} error={error} />
    {!loading && !error && (orders.length ? <OrderTable orders={orders} /> : <Alert severity="info">No orders yet.</Alert>)}
  </Stack>;
}
export default function Page() { return <AuthGuard><Orders /></AuthGuard>; }
