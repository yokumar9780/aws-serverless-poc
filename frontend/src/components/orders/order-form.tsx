'use client';
import * as React from 'react';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import type { Inventory } from '@/types';

export default function OrderForm({ items, busy, onSubmit }: {
  items: Inventory[]; busy: boolean; onSubmit: (id: string, quantity: number) => void;
}) {
  const [id, setId] = React.useState('');
  const [quantity, setQuantity] = React.useState('1');
  const item = items.find((product) => product.productId === id);
  return <Stack component="form" spacing={2} sx={{ maxWidth: 480 }} onSubmit={(event) => {
    event.preventDefault(); onSubmit(id, Number(quantity));
  }}>
    <TextField select label="Product" required value={id} onChange={(e) => setId(e.target.value)}>
      {items.map((product) => <MenuItem key={product.productId} value={product.productId}>{product.productName} ({product.productId})</MenuItem>)}
    </TextField>
    <TextField label="Quantity" type="number" required value={quantity} onChange={(e) => setQuantity(e.target.value)} slotProps={{ htmlInput: { min: 1, step: 1 } }} />
    {item && <Typography>Estimated total: {(item.price * Number(quantity)).toFixed(2)}</Typography>}
    <Button type="submit" variant="contained" disabled={busy || !item}>{busy ? 'Creating…' : 'Create order'}</Button>
  </Stack>;
}
