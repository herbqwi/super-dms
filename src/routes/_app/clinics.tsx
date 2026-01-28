import { createFileRoute } from '@tanstack/react-router';

import { ClinicsPage } from '@/pages/_app/clinics';

export const Route = createFileRoute('/_app/clinics')({
  component: ClinicsPage
});
