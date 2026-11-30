'use client';

import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';
import MenuIcon from '@mui/icons-material/Menu';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import { DRAWER_WIDTH } from './sidebar';
import Button from '@mui/material/Button';
import Link from 'next/link';
import { useAuth } from '@/components/auth/auth-provider';

interface NavbarProps {
  onMenuToggle: () => void;
}

export default function Navbar({ onMenuToggle }: NavbarProps) {
  const { session, signOut } = useAuth();
  return (
    <AppBar
      position="fixed"
      sx={{
        width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
        ml: { md: `${DRAWER_WIDTH}px` },
      }}
    >
      <Toolbar>
        <IconButton
          color="inherit"
          aria-label="open navigation menu"
          edge="start"
          onClick={onMenuToggle}
          sx={{ mr: 2, display: { md: 'none' } }}
        >
          <MenuIcon />
        </IconButton>

        <RocketLaunchIcon sx={{ mr: 1 }} />
        <Typography variant="h6" noWrap component="h1" sx={{ flexGrow: 1 }}>
          Order Management System
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Chip
            label="Phase 2"
            size="small"
            color="secondary"
            variant="filled"
          />
          {session
            ? <Button color="inherit" onClick={signOut}>Sign out</Button>
            : <Button color="inherit" component={Link} href="/login">Sign in</Button>}
          <Chip
            label="POC"
            size="small"
            variant="outlined"
            sx={{ color: 'inherit', borderColor: 'rgba(255,255,255,0.5)' }}
          />
        </Box>
      </Toolbar>
    </AppBar>
  );
}
