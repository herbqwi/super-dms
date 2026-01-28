export interface AdminStats {
  totalUsers: {
    count: number;
    change: number;
    changePercent: number;
  };
  totalOrganizations: {
    count: number;
    change: number;
    changePercent: number;
  };
  totalPatients: {
    count: number;
    change: number;
    changePercent: number;
  };
}

export interface UserGrowthData {
  periodStart: string;
  periodEnd: string;
  label: string;
  count: number;
}

export interface UserGrowthResponse {
  data: UserGrowthData[];
  total: number;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image: string | null;
  isSuperAdmin: boolean;
  createdAt: string;
  updatedAt: string;
  organizationsCount: number;
}

export interface AdminOrganization {
  id: string;
  name: string;
  slug: string;
  logo: string | null;
  createdAt: string;
  membersCount: number;
  patientsCount: number;
  subscriptionPlan: string | null;
  subscriptionStatus: string | null;
}

export interface AdminTransaction {
  id: string;
  invoiceNumber: string;
  organizationId: string;
  organizationName: string;
  patientId: string;
  patientName: string;
  totalAmount: number;
  paidAmount: number;
  status: string;
  createdAt: string;
  issuedAt: string | null;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface UpdateUserInput {
  name?: string;
}

export interface UpdateOrganizationInput {
  name?: string;
}
