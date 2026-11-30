/** Shared frontend types — mirrors backend types in src/types/ */

/** Health check response */
export interface HealthStatus {
  status: 'healthy' | 'degraded' | 'unhealthy';
  timestamp: string;
  version: string;
  uptime: number;
}

/** Phase status for the home dashboard */
export interface PhaseInfo {
  phase: number;
  title: string;
  description: string;
  status: 'complete' | 'current' | 'upcoming';
  features: string[];
}
