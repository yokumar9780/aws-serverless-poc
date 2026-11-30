'use client';
import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import AuthGuard from '@/components/auth/auth-guard';
import { useAuth } from '@/components/auth/auth-provider';
import LoadState from '@/components/common/load-state';
import OrderForm from '@/components/orders/order-form';
import { allInventory, createOrder, errorMessage } from '@/lib/api-client';
import type { Inventory } from '@/types';

function NewOrder() {
  const { getToken } = useAuth();
  const router = useRouter();
  const [items, setItems] = React.useState<Inventory[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState('');
  React.useEffect(() => {
    let active = true;
    getToken().then(allInventory).then((data) => { if (active) setItems(data); })
      .catch((err) => { if (active) setError(errorMessage(err)); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [getToken]);
  async function submit(productId: string, quantity: number) {
    setBusy(true); setError('');
    try { const order = await createOrder({ productId, quantity }, await getToken()); router.push(`/orders/${encodeURIComponent(order.orderId)}?created=1`); }
    catch (err) { setError(errorMessage(err)); }
    finally { setBusy(false); }
  }
  return <Stack spacing={2}>
    <Typography variant="h4">New order</Typography>
    <LoadState loading={loading} error={error} />
    {!loading && items.length > 0 && <OrderForm items={items} busy={busy} onSubmit={submit} />}
    {!loading && !error && items.length === 0 && <Alert severity="info" action={<Button component={Link} href="/inventory/new">Add product</Button>}>No products available.</Alert>}
  </Stack>;
}
export default function Page() { return <AuthGuard><NewOrder /></AuthGuard>; }
