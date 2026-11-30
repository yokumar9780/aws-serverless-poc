'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid2';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import CircularProgress from '@mui/material/CircularProgress';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RefreshIcon from '@mui/icons-material/Refresh';
import { API_URL, REGION } from '@/lib/constants';

interface HealthCheckResult {
  frontend: 'healthy' | 'checking';
  backendApi: 'healthy' | 'unreachable' | 'checking';
  timestamp: string;
  environment: Record<string, string>;
  responseTimeMs?: number;
}

export default function HealthPage() {
  const [health, setHealth] = React.useState<HealthCheckResult>({
    frontend: 'checking',
    backendApi: 'checking',
    timestamp: new Date().toISOString(),
    environment: {},
  });
  const [loading, setLoading] = React.useState(true);

  const runHealthCheck = React.useCallback(async () => {
    setLoading(true);
    const start = performance.now();

    // Frontend is healthy if this page rendered
    const result: HealthCheckResult = {
      frontend: 'healthy',
      backendApi: 'checking',
      timestamp: new Date().toISOString(),
      environment: {
        'Next.js Runtime': typeof window !== 'undefined' ? 'Client' : 'Server',
        'API URL': API_URL || '(not configured)',
        Region: REGION,
        'Node Environment': process.env.NODE_ENV ?? 'unknown',
      },
    };

    // Check backend API if URL is configured
    if (API_URL) {
      try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 5000);
        const res = await fetch(`${API_URL}/health`, { signal: controller.signal });
        clearTimeout(timeout);
        result.backendApi = res.ok ? 'healthy' : 'unreachable';
      } catch {
        result.backendApi = 'unreachable';
      }
    } else {
      result.backendApi = 'unreachable';
    }

    result.responseTimeMs = Math.round(performance.now() - start);
    setHealth(result);
    setLoading(false);
  }, []);

  React.useEffect(() => {
    runHealthCheck();
  }, [runHealthCheck]);

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4">Health Check</Typography>
        <Button
          variant="outlined"
          startIcon={<RefreshIcon />}
          onClick={runHealthCheck}
          disabled={loading}
        >
          Refresh
        </Button>
      </Box>

      <Grid container spacing={3}>
        {/* Frontend status */}
        <Grid size={{ xs: 12, sm: 6 }}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6">Frontend</Typography>
                {loading ? (
                  <CircularProgress size={20} />
                ) : (
                  <Chip
                    icon={<CheckCircleIcon />}
                    label={health.frontend}
                    color="success"
                    size="small"
                  />
                )}
              </Box>
              <Typography variant="body2" color="text.secondary">
                Next.js application running on {typeof window !== 'undefined' ? 'the client' : 'the server'}.
                This page confirms the frontend is operational.
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Backend API status */}
        <Grid size={{ xs: 12, sm: 6 }}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h6">Backend API</Typography>
                {loading ? (
                  <CircularProgress size={20} />
                ) : (
                  <Chip
                    label={health.backendApi}
                    color={health.backendApi === 'healthy' ? 'success' : 'warning'}
                    size="small"
                  />
                )}
              </Box>
              <Typography variant="body2" color="text.secondary">
                {health.backendApi === 'unreachable'
                  ? 'Backend API is not reachable. This is expected in Phase 1 — the REST API is built in Phase 2.'
                  : 'Backend API Gateway is responding normally.'}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        {/* Environment details */}
        <Grid size={{ xs: 12 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Environment
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <TableContainer component={Paper} variant="outlined">
                <Table size="small" aria-label="environment details">
                  <TableBody>
                    {Object.entries(health.environment).map(([key, value]) => (
                      <TableRow key={key}>
                        <TableCell component="th" scope="row" sx={{ fontWeight: 500, width: '30%' }}>
                          {key}
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" component="code" sx={{ fontFamily: 'monospace' }}>
                            {value}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ))}
                    <TableRow>
                      <TableCell component="th" scope="row" sx={{ fontWeight: 500 }}>
                        Timestamp
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" component="code" sx={{ fontFamily: 'monospace' }}>
                          {health.timestamp}
                        </Typography>
                      </TableCell>
                    </TableRow>
                    {health.responseTimeMs !== undefined && (
                      <TableRow>
                        <TableCell component="th" scope="row" sx={{ fontWeight: 500 }}>
                          Check Duration
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" component="code" sx={{ fontFamily: 'monospace' }}>
                            {health.responseTimeMs}ms
                          </Typography>
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
