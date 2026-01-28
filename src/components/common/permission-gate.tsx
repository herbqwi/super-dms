import type { ReactNode } from 'react';

import type { Permission } from '@/constants/core/route-permissions';
import { usePermissions } from '@/hooks/common';

interface PermissionGateProps {
  permission?: Permission;
  anyOf?: Permission[];
  allOf?: Permission[];
  fallback?: ReactNode;
  children: ReactNode;
}

export function PermissionGate(props: PermissionGateProps) {
  const { hasPermission, hasAnyPermission, hasAllPermissions } = usePermissions();

  const isAllowed = (() => {
    if (props.permission) {
      return hasPermission(props.permission);
    }
    if (props.anyOf && props.anyOf.length > 0) {
      return hasAnyPermission(props.anyOf);
    }
    if (props.allOf && props.allOf.length > 0) {
      return hasAllPermissions(props.allOf);
    }
    return true;
  })();

  if (!isAllowed) {
    return props.fallback ?? null;
  }

  return <>{props.children}</>;
}

interface UsePermissionGateOptions {
  permission?: Permission;
  anyOf?: Permission[];
  allOf?: Permission[];
}

export function usePermissionGate(options: UsePermissionGateOptions): boolean {
  const { hasPermission, hasAnyPermission, hasAllPermissions } = usePermissions();

  if (options.permission) {
    return hasPermission(options.permission);
  }
  if (options.anyOf && options.anyOf.length > 0) {
    return hasAnyPermission(options.anyOf);
  }
  if (options.allOf && options.allOf.length > 0) {
    return hasAllPermissions(options.allOf);
  }
  return true;
}
