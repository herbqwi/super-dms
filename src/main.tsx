import { StrictMode } from 'react';

import { RouterProvider, createRouter } from '@tanstack/react-router';
import ReactDOM from 'react-dom/client';

import { RootProviders, RouteErrorFallback, getContext } from './components/core';
import { routeTree } from './routeTree.gen';
import '@/integrations/i18n';
import './styles.css';

const router = createRouter({
  routeTree,
  context: {
    ...getContext()
  },
  defaultPreload: 'intent',
  scrollRestoration: true,
  defaultStructuralSharing: true,
  defaultPreloadStaleTime: 1000 * 30,
  defaultPendingMs: Infinity,
  defaultErrorComponent: RouteErrorFallback
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

const rootElement = document.getElementById('app');
if (rootElement && !rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <StrictMode>
      <RootProviders>
        <RouterProvider router={router} />
      </RootProviders>
    </StrictMode>
  );
}
