'use client';

import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Link from 'next/link';
import { useAuth } from './auth-provider';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const { session } = useAuth();
  if (!session) return <Alert severity="info" action={<Button component={Link} href="/login">Sign in</Button>}>Sign in to manage orders and inventory.</Alert>;
  return children;
}
