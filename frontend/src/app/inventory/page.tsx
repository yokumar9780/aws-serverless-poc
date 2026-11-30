'use client';

import * as React from 'react';
import Link from 'next/link';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Snackbar from '@mui/material/Snackbar';
import AuthGuard from '@/components/auth/auth-guard';
import { useAuth } from '@/components/auth/auth-provider';
import LoadState from '@/components/common/load-state';
import InventoryTable from '@/components/inventory/inventory-table';
import { errorMessage, listInventory } from '@/lib/api-client';
import type { Inventory } from '@/types';

function InventoryList() {
  const { getToken } = useAuth();
  const [items, setItems] = React.useState<Inventory[]>([]);
  const [cursor, setCursor] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState('');
  const [saved, setSaved] = React.useState(false);
  React.useEffect(() => {
    setSaved(new URLSearchParams(window.location.search).has('saved'));
    let active = true;
    getToken().then((token) => listInventory(token)).then((page) => {
      if (active) { setItems(page.items); setCursor(page.nextCursor); }
    }).catch((err) => { if (active) setError(errorMessage(err)); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [getToken]);
  async function loadMore() {
    if (!cursor) return;
    setLoading(true); setError('');
    try { const page = await listInventory(await getToken(), cursor); setItems((old) => [...old, ...page.items]); setCursor(page.nextCursor); }
    catch (err) { setError(errorMessage(err)); }
    finally { setLoading(false); }
  }
  return <Stack spacing={2}>
    <Stack direction="row" justifyContent="space-between" alignItems="center"><Typography variant="h4">Inventory</Typography><Button component={Link} href="/inventory/new" variant="contained">Add product</Button></Stack>
    <LoadState loading={loading} error={error} />
    {items.length > 0 && <InventoryTable items={items} />}
    {!loading && !error && items.length === 0 && <Alert severity="info">No inventory items yet.</Alert>}
    {cursor && <Button onClick={loadMore} disabled={loading}>Load more</Button>}
    <Snackbar open={saved} autoHideDuration={4000} onClose={() => setSaved(false)}><Alert severity="success" onClose={() => setSaved(false)}>Product saved.</Alert></Snackbar>
  </Stack>;
}
export default function Page() { return <AuthGuard><InventoryList /></AuthGuard>; }
