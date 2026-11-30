'use client';
import { useParams } from 'next/navigation';
import AuthGuard from '@/components/auth/auth-guard';
import InventoryEditor from '@/components/inventory/inventory-editor';
export default function Page() {
  const { productId } = useParams<{ productId: string }>();
  return <AuthGuard><InventoryEditor id={productId} /></AuthGuard>;
}
