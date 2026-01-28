import { createFileRoute } from '@tanstack/react-router';

import { adminQueries } from '@/api/admin';
import { ClinicsPage } from '@/pages/_app/clinics';

export const Route = createFileRoute('/_app/clinics')({
  loader: async (opts) => {
    const { queryClient } = opts.context;
    await queryClient.ensureQueryData(adminQueries.organizationsList({ page: 1, limit: 10 }));
  },
  component: ClinicsPage
});
