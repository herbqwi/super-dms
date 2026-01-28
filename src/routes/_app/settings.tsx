import { createFileRoute } from '@tanstack/react-router';

import type { SettingsTab } from '@/@types/pages/_app/settings';
import { SettingsPage } from '@/pages/_app/settings';

interface SettingsSearch {
  tab?: SettingsTab;
}

export const Route = createFileRoute('/_app/settings')({
  validateSearch: (search: Record<string, unknown>): SettingsSearch => {
    return {
      tab: (search.tab as SettingsTab) || undefined
    };
  },
  component: SettingsPage
});
