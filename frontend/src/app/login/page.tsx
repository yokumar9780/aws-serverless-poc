'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { useAuth } from '@/components/auth/auth-provider';
import { errorMessage } from '@/lib/api-client';

export default function LoginPage() {
  const { signIn } = useAuth();
  const router = useRouter();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [error, setError] = React.useState('');
  const [busy, setBusy] = React.useState(false);
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true); setError('');
    try { await signIn(email, password); router.push('/orders'); }
    catch (err) { setError(errorMessage(err)); }
    finally { setBusy(false); }
  }
  return <Box component="form" onSubmit={submit} sx={{ maxWidth: 420 }}>
    <Stack spacing={2}>
      <Typography variant="h4">Sign in</Typography>
      <Typography>Use a confirmed Cognito account. Sessions are kept in memory and end when the page is reloaded.</Typography>
      {error && <Alert severity="error">{error}</Alert>}
      <TextField label="Email" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
      <TextField label="Password" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
      <Button type="submit" variant="contained" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</Button>
    </Stack>
  </Box>;
}
