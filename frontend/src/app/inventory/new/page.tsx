import AuthGuard from '@/components/auth/auth-guard';
import InventoryEditor from '@/components/inventory/inventory-editor';
export default function Page() { return <AuthGuard><InventoryEditor /></AuthGuard>; }
