'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { useAuth } from '@/components/auth/auth-provider';
import LoadState from '@/components/common/load-state';
import InventoryForm from './inventory-form';
import { errorMessage, getInventory, updateInventory } from '@/lib/api-client';
import type { Inventory, UpdateInventoryInput } from '@/types';

export default function InventoryEditor({ id }: { id?: string }) {
  const { getToken } = useAuth();
  const router = useRouter();
  const [item, setItem] = React.useState<Inventory>();
  const [loading, setLoading] = React.useState(!!id);
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState('');
  React.useEffect(() => {
    if (!id) return;
    let active = true;
    getToken().then((token) => getInventory(id, token)).then((data) => { if (active) setItem(data); })
      .catch((err) => { if (active) setError(errorMessage(err)); }).finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id, getToken]);
  async function save(productId: string, input: UpdateInventoryInput) {
    setBusy(true); setError('');
    try { await updateInventory(productId, input, await getToken()); router.push('/inventory?saved=1'); }
    catch (err) { setError(errorMessage(err)); }
    finally { setBusy(false); }
  }
  return <Stack spacing={2}>
    <Typography variant="h4">{id ? 'Edit product' : 'Add product'}</Typography>
    {loading && <LoadState loading error="" />}
    {error && <Alert severity="error">{error}</Alert>}
    {!loading && (!id || item) && <InventoryForm item={item} onSave={save} busy={busy} />}
  </Stack>;
}
