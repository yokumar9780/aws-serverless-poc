/** Backend API Gateway URL — injected at build time */
export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? '';

/** AWS region */
export const REGION = process.env.NEXT_PUBLIC_REGION ?? 'eu-west-1';

/** Application metadata */
export const APP_NAME = 'Order Management System';
export const APP_DESCRIPTION = 'AWS Serverless POC — Order Management System built with CDK, Lambda, DynamoDB, and more.';

/** Navigation items for the sidebar — grows with each phase */
export interface NavItem {
  label: string;
  href: string;
  icon: string; // MUI icon name
  phase: number; // Backend phase this feature requires
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/', icon: 'Home', phase: 1 },
  { label: 'Health Check', href: '/health', icon: 'MonitorHeart', phase: 1 },
  // Phase 2+
  // { label: 'Orders', href: '/orders', icon: 'ShoppingCart', phase: 2 },
  // { label: 'Inventory', href: '/inventory', icon: 'Inventory', phase: 2 },
];
