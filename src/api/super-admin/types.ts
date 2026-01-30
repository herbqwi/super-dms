import type { UseQueryOptions, UseMutationOptions } from '@tanstack/react-query';

export interface SuperAdminStatsResponse {
  totalUsers: number;
  freeTrialUsers: number;
  totalPatients: number;
  totalCashManaged: number;
}

export type UserChartPeriod = 'weekly' | 'monthly';

export interface UserChartDataPoint {
  periodStart: string;
  periodEnd: string;
  label: string;
  count: number;
}

export interface UserChartResponse {
  data: UserChartDataPoint[];
  total: number;
}

export interface UsersListParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface UserItem {
  id: string;
  name: string;
  email: string;
  image: string | null;
  isSuperAdmin: boolean;
  emailVerified: boolean;
  clinicsCount: number;
  createdAt: string;
}

export interface UsersListResponse {
  data: UserItem[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ToggleSuperAdminResponse {
  id: string;
  isSuperAdmin: boolean;
}

export interface ClinicsListParams {
  page?: number;
  limit?: number;
  search?: string;
}

export interface ClinicItem {
  id: string;
  name: string;
  slug: string;
  logo: string | null;
  ownerName: string;
  ownerEmail: string;
  subscriptionPlan: string | null;
  subscriptionStatus: string | null;
  membersCount: number;
  patientsCount: number;
  createdAt: string;
}

export interface ClinicsListResponse {
  data: ClinicItem[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ChangeSubscriptionRequest {
  plan: string;
  status?: string;
}

export interface ChangeSubscriptionResponse {
  id: string;
  plan: string;
  status: string;
}

export interface PaymentsListParams {
  page?: number;
  limit?: number;
  clinicId?: string;
  search?: string;
}

export interface PaymentItem {
  id: string;
  paymentNumber: string;
  amount: number;
  paymentMethod: string | null;
  reference: string | null;
  receivedAt: string;
  invoiceNumber: string;
  patientName: string;
  clinicName: string;
  clinicId: string;
}

export interface PaymentsListResponse {
  data: PaymentItem[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export type SuperAdminQueryOptions<TData> = Omit<
  UseQueryOptions<TData, unknown>,
  'queryFn' | 'queryKey'
>;

export interface MutationCallbacks<TData, TVariables, TContext = unknown> {
  onMutate?: (variables: TVariables) => Promise<TContext | undefined> | TContext | undefined;
  onSuccess?: (data: TData, variables: TVariables, context: TContext | undefined) => void;
  onError?: (error: Error, variables: TVariables, context: TContext | undefined) => void;
  onSettled?: (data: TData | undefined, error: Error | null, variables: TVariables, context: TContext | undefined) => void;
}
