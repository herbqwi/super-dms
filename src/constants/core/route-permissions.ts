export const PERMISSIONS = {} as const;

export type Permission = never;

export const ROUTE_PERMISSIONS: Record<string, Permission | null> = {
  '/dashboard': null,
  '/users': null,
  '/clinics': null,
  '/sales': null,
  '/settings': null
} as const;

export function getRoutePermission(href: string): Permission | null {
  return ROUTE_PERMISSIONS[href] ?? null;
}
