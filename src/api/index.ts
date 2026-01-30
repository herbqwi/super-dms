import { authClient } from './auth';
import { clinics } from './clinics';
import { dashboard } from './dashboard';
import { invoices } from './invoices';
import { notifications } from './notifications';
import { permissions } from './permissions';
import { subscriptions } from './subscriptions';
import { superAdmin } from './super-admin';
import { uploads } from './uploads';
import { userPreferences } from './user-preferences';
import { users } from './users';

export const api = {
  auth: authClient,
  clinics,
  dashboard,
  invoices,
  notifications,
  permissions,
  subscriptions,
  superAdmin,
  uploads,
  userPreferences,
  users
};

export * from './auth';
export * from './clinics';
export * from './dashboard';
export * from './invoices';
export * from './notifications';
export * from './permissions';
export * from './subscriptions';
export * from './super-admin';
export * from './uploads';
export * from './user-preferences';
export * from './users';
export { apiClient } from './openapi-instance';
