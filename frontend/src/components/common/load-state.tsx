'use client';

import Alert from '@mui/material/Alert';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';

export default function LoadState({ loading, error }: { loading: boolean; error: string }) {
  if (loading) return <Stack spacing={1} aria-label="Loading"><Skeleton height={45} /><Skeleton height={45} /><Skeleton height={45} /></Stack>;
  if (error) return <Alert severity="error">{error}</Alert>;
  return null;
}
