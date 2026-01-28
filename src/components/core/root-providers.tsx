import type { ReactNode } from 'react';

import { Provider, getQueryClient } from '@/integrations/tanstack-query';
import { Toaster } from '@/components/ui/sonner';

interface RootProvidersProps {
  children: ReactNode;
}

export function RootProviders(props: RootProvidersProps) {
  return (
    <Provider queryClient={getQueryClient()}>
      {props.children}
      <Toaster position="top-center" richColors closeButton />
    </Provider>
  );
}
