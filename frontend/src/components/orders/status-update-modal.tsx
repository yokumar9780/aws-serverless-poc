'use client';
import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import type { OrderStatus } from '@/types';

export const transitions: Record<OrderStatus, OrderStatus[]> = {
  PENDING: ['CONFIRMED', 'CANCELLED'], CONFIRMED: ['SHIPPED', 'CANCELLED'], SHIPPED: [], CANCELLED: [],
};
export default function StatusUpdateModal({ status, open, busy, onClose, onUpdate }: {
  status: OrderStatus; open: boolean; busy: boolean; onClose: () => void; onUpdate: (status: OrderStatus) => void;
}) {
  const [next, setNext] = React.useState<OrderStatus | ''>('');
  React.useEffect(() => { if (open) setNext(''); }, [open, status]);
  return <Dialog open={open} onClose={busy ? undefined : onClose} fullWidth maxWidth="xs">
    <DialogTitle>Update status</DialogTitle>
    <DialogContent><TextField select fullWidth label="New status" value={next && transitions[status].includes(next) ? next : ''} onChange={(e) => setNext(e.target.value as OrderStatus)} sx={{ mt: 1 }}>
      {transitions[status].map((value) => <MenuItem key={value} value={value}>{value}</MenuItem>)}
    </TextField></DialogContent>
    <DialogActions><Button onClick={onClose} disabled={busy}>Cancel</Button><Button onClick={() => { if (next) onUpdate(next); }} disabled={!next || busy}>Update</Button></DialogActions>
  </Dialog>;
}
