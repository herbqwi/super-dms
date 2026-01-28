import { useEffect, type ReactNode } from 'react';

import { ThemeProvider } from 'next-themes';

import { Toaster } from '@/components/ui/sonner';
import { usePreferencesSync } from '@/hooks/core/use-preferences-sync';
import { Provider, getQueryClient } from '@/integrations/tanstack-query';
import { useUserPreferencesStore } from '@/stores/user-preferences';
import {
  applyFontSize,
  applyLanguageDirection,
  applyPrimaryColor,
  applyThemeMode
} from '@/utils/common/apply-preferences';

interface RootProvidersProps {
  children: ReactNode;
}

function AppearanceSync() {
  const appearance = useUserPreferencesStore((state) => state.appearance);

  useEffect(() => {
    applyPrimaryColor(appearance.primaryColor);
    applyFontSize(appearance.fontSize);
    applyThemeMode(appearance.theme);
    applyLanguageDirection(appearance.language);
  }, [appearance.primaryColor, appearance.fontSize, appearance.theme, appearance.language]);

  return null;
}

function PreferencesSync() {
  usePreferencesSync();
  return null;
}

export function RootProviders(props: RootProvidersProps) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      storageKey="super-admin:theme"
    >
      <Provider queryClient={getQueryClient()}>
        <AppearanceSync />
        <PreferencesSync />
        {props.children}
        <Toaster position="top-center" richColors closeButton />
      </Provider>
    </ThemeProvider>
  );
}
