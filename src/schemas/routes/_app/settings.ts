import { z } from 'zod';

export const settingsSearchSchema = z.object({
  tab: z
    .enum(['profile', 'appearance'])
    .optional()
});

export type SettingsSearch = z.infer<typeof settingsSearchSchema>;
