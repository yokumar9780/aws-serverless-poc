'use client';

import * as React from 'react';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import type { Inventory, UpdateInventoryInput } from '@/types';

export default function InventoryForm({ item, onSave, busy }: {
  item?: Inventory;
  onSave: (id: string, input: UpdateInventoryInput) => void;
  busy: boolean;
}) {
  const [id, setId] = React.useState(item?.productId ?? '');
  const [name, setName] = React.useState(item?.productName ?? '');
  const [quantity, setQuantity] = React.useState(String(item?.quantity ?? 0));
  const [price, setPrice] = React.useState(item ? String(item.price) : '');
  return <Stack component="form" spacing={2} sx={{ maxWidth: 480 }} onSubmit={(event) => {
    event.preventDefault();
    onSave(id.trim(), { productName: name.trim(), quantity: Number(quantity), price: Number(price) });
  }}>
    <TextField label="Product ID" required disabled={!!item} value={id} onChange={(e) => setId(e.target.value)} />
    <TextField label="Product name" required value={name} onChange={(e) => setName(e.target.value)} />
    <TextField label="Quantity" type="number" required value={quantity} onChange={(e) => setQuantity(e.target.value)} slotProps={{ htmlInput: { min: 0, step: 1 } }} />
    <TextField label="Price" type="number" required value={price} onChange={(e) => setPrice(e.target.value)} slotProps={{ htmlInput: { min: 0.01, step: 'any' } }} />
    <Button type="submit" variant="contained" disabled={busy || !id.trim() || !name.trim()}>{busy ? 'Saving…' : 'Save'}</Button>
  </Stack>;
}
