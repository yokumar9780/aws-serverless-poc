import type { Metadata } from 'next';
import ThemeRegistry from '@/components/theme/ThemeRegistry';
import AppShell from '@/components/layout/app-shell';
import { APP_NAME, APP_DESCRIPTION } from '@/lib/constants';
import { AuthProvider } from '@/components/auth/auth-provider';

export const metadata: Metadata = {
  title: APP_NAME,
  description: APP_DESCRIPTION,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeRegistry>
          <AuthProvider><AppShell>{children}</AppShell></AuthProvider>
        </ThemeRegistry>
      </body>
    </html>
  );
}
