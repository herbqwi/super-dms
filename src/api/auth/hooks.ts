import { useQuery } from '@tanstack/react-query';

import { authClient } from '@/lib/auth-client';

import { authKeys } from './keys';

export function useSession() {
  return useQuery({
    queryKey: authKeys.session(),
    queryFn: () => authClient.getSession()
  });
}
