import { authKeys, getSessionFn } from '@/api/auth';
import type { QueryClient } from '@tanstack/react-query';
import { redirect } from '@tanstack/react-router';

interface SessionPayload {
  data: {
    user?: {
      id: string;
      email: string;
      emailVerified: boolean;
      isSuperAdmin?: boolean;
    };
    session?: {
      activeOrganizationId?: string | null;
    };
  } | null;
}

interface RouteInfo {
  routeId: string;
  fullPath?: string;
  staticData?: {
    noProtection?: boolean;
    isAuthRoute?: boolean;
  };
}

type SessionUser = NonNullable<SessionPayload['data']>['user'];

export interface SessionData {
  user: SessionUser | null;
  isAuthenticated: boolean;
  isEmailVerified: boolean;
  isSuperAdmin: boolean;
}

export async function fetchSession(
  queryClient: QueryClient
): Promise<SessionData> {
  let sessionPayload: SessionPayload | null = null;
  try {
    sessionPayload = await queryClient.fetchQuery({
      queryKey: authKeys.getSession,
      queryFn: getSessionFn,
      staleTime: Infinity,
      gcTime: 1000 * 60 * 30,
      retry: false
    });
  } catch {
    sessionPayload = null;
  }

  const sessionUser = sessionPayload?.data?.user ?? null;
  const isAuthenticated = !!sessionUser;
  const isEmailVerified = sessionUser?.emailVerified ?? false;
  const isSuperAdmin = sessionUser?.isSuperAdmin ?? false;

  return {
    user: sessionUser,
    isAuthenticated,
    isEmailVerified,
    isSuperAdmin
  };
}

export function requireAuthenticated(session: SessionData): void {
  if (!session.isAuthenticated) {
    throw redirect({ to: '/sign-in', replace: true });
  }
}

export function requireEmailVerified(session: SessionData): void {
  if (session.isAuthenticated && !session.isEmailVerified) {
    throw redirect({ to: '/sign-in', replace: true });
  }
}

export function requireSuperAdmin(session: SessionData): void {
  if (!session.isSuperAdmin) {
    throw redirect({ to: '/sign-in', replace: true });
  }
}

export function isAuthRoute(routeInfo: RouteInfo): boolean {
  return routeInfo.staticData?.isAuthRoute ?? false;
}

export function isProtectedRoute(routeInfo: RouteInfo): boolean {
  return !routeInfo.staticData?.noProtection;
}

export function isEmailVerificationRoute(routeId: string): boolean {
  return routeId === '/_auth/verify-email' || routeId === '/_auth/verify-otp';
}

export async function handleAuthenticatedRedirect(
  session: SessionData
): Promise<void> {
  throw redirect({ to: '/dashboard', replace: true });
}
