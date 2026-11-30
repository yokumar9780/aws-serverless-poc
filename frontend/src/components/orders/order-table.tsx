'use client';
import * as React from 'react';
import Link from 'next/link';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableContainer from '@mui/material/TableContainer';
import TableSortLabel from '@mui/material/TableSortLabel';
import OrderStatusBadge from './order-status-badge';
import type { Order } from '@/types';

export default function OrderTable({ orders }: { orders: Order[] }) {
  const [ascending, setAscending] = React.useState(false);
  const sorted = [...orders].sort((a, b) => ascending
    ? a.createdAt.localeCompare(b.createdAt) : b.createdAt.localeCompare(a.createdAt));
  return <TableContainer><Table aria-label="Orders">
    <TableHead><TableRow><TableCell>Order ID</TableCell><TableCell>Product</TableCell><TableCell>Quantity</TableCell><TableCell>Total</TableCell><TableCell>Status</TableCell><TableCell><TableSortLabel active direction={ascending ? 'asc' : 'desc'} onClick={() => setAscending(!ascending)}>Date</TableSortLabel></TableCell></TableRow></TableHead>
    <TableBody>{sorted.map((order) => <TableRow key={order.orderId} hover>
      <TableCell><Link href={`/orders/${encodeURIComponent(order.orderId)}`}>{order.orderId}</Link></TableCell>
      <TableCell>{order.productId}</TableCell><TableCell>{order.quantity}</TableCell><TableCell>{order.totalAmount.toFixed(2)}</TableCell>
      <TableCell><OrderStatusBadge status={order.status} /></TableCell><TableCell>{new Date(order.createdAt).toLocaleString()}</TableCell>
    </TableRow>)}</TableBody>
  </Table></TableContainer>;
}
