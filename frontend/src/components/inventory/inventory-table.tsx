import Link from 'next/link';
import Button from '@mui/material/Button';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TableContainer from '@mui/material/TableContainer';
import type { Inventory } from '@/types';

export default function InventoryTable({ items }: { items: Inventory[] }) {
  return <TableContainer><Table aria-label="Inventory">
    <TableHead><TableRow><TableCell>Product ID</TableCell><TableCell>Name</TableCell><TableCell>Quantity</TableCell><TableCell>Price</TableCell><TableCell>Actions</TableCell></TableRow></TableHead>
    <TableBody>{items.map((item) => <TableRow key={item.productId}>
      <TableCell>{item.productId}</TableCell><TableCell>{item.productName}</TableCell><TableCell>{item.quantity}</TableCell>
      <TableCell>{item.price.toFixed(2)}</TableCell>
      <TableCell><Button component={Link} href={`/inventory/edit/${encodeURIComponent(item.productId)}`}>Edit</Button></TableCell>
    </TableRow>)}</TableBody>
  </Table></TableContainer>;
}
