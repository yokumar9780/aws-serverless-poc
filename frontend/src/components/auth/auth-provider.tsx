'use client';

import * as React from 'react';

interface Session { idToken: string; refreshToken: string; expiresAt: number; email: string }
interface AuthContextValue {
  session: Session | null;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => void;
  getToken: () => Promise<string>;
}
const AuthContext = React.createContext<AuthContextValue | null>(null);

async function authenticate(parameters: Record<string, string>, flow: string) {
  const region = process.env.NEXT_PUBLIC_REGION || 'eu-west-1';
  const clientId = process.env.NEXT_PUBLIC_COGNITO_CLIENT_ID;
  if (!clientId) throw new Error('NEXT_PUBLIC_COGNITO_CLIENT_ID is not configured.');
  const response = await fetch(`https://cognito-idp.${region}.amazonaws.com/`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-amz-json-1.1', 'X-Amz-Target': 'AWSCognitoIdentityProviderService.InitiateAuth' },
    body: JSON.stringify({ AuthFlow: flow, ClientId: clientId, AuthParameters: parameters }),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || 'Sign-in failed.');
  if (!result.AuthenticationResult?.IdToken) throw new Error('Additional Cognito sign-in challenges are not supported.');
  return result.AuthenticationResult as { IdToken: string; RefreshToken?: string; ExpiresIn?: number };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = React.useState<Session | null>(null);
  const signIn = React.useCallback(async (email: string, password: string) => {
    const result = await authenticate({ USERNAME: email, PASSWORD: password }, 'USER_PASSWORD_AUTH');
    if (!result.RefreshToken || !result.ExpiresIn) throw new Error('Cognito did not return a complete session.');
    setSession({ email, idToken: result.IdToken, refreshToken: result.RefreshToken, expiresAt: Date.now() + result.ExpiresIn * 1000 });
  }, []);
  const signOut = React.useCallback(() => setSession(null), []);
  React.useEffect(() => {
    window.addEventListener('session-expired', signOut);
    return () => window.removeEventListener('session-expired', signOut);
  }, [signOut]);
  const getToken = React.useCallback(async () => {
    if (!session) throw new Error('Please sign in.');
    if (Date.now() < session.expiresAt - 60_000) return session.idToken;
    try {
      const result = await authenticate({ REFRESH_TOKEN: session.refreshToken }, 'REFRESH_TOKEN_AUTH');
      if (!result.ExpiresIn) throw new Error('Cognito did not return a token expiry.');
      setSession((current) => current === session
        ? { ...current, idToken: result.IdToken, expiresAt: Date.now() + result.ExpiresIn! * 1000 }
        : current);
      return result.IdToken;
    } catch (error) {
      setSession(null);
      throw error;
    }
  }, [session]);
  return <AuthContext.Provider value={{ session, signIn, signOut, getToken }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = React.useContext(AuthContext);
  if (!context) throw new Error('AuthProvider is missing.');
  return context;
}
