import type {
  AdminStats,
  AdminUser,
  AdminOrganization,
  AdminTransaction,
  PaginatedResponse,
  UpdateUserInput,
  UpdateOrganizationInput,
  UserGrowthResponse,
} from "./types";

const API_BASE = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/$/, "");
const API_PREFIX = "/api/v1";

async function fetchApi<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const headers = new Headers(options.headers);
  const isFormData = options.body instanceof FormData;
  if (!headers.has("Content-Type") && !isFormData) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_BASE}${API_PREFIX}${path}`, {
    ...options,
    headers,
    credentials: "include",
  });

  if (!response.ok) {
    const errorText = await response.text();
    let message = "Request failed";
    if (errorText) {
      try {
        const error = JSON.parse(errorText) as {
          error?: { message?: string };
          message?: string;
        };
        message = error.error?.message || error.message || message;
      } catch {
        message = errorText;
      }
    }
    throw new Error(message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const responseText = await response.text();
  if (!responseText) {
    return undefined as T;
  }

  try {
    return JSON.parse(responseText) as T;
  } catch {
    throw new Error("Invalid JSON response");
  }
}

export async function getAdminStats(): Promise<AdminStats> {
  return fetchApi<AdminStats>("/admin/stats");
}

export async function getUserGrowth(
  period: "weekly" | "monthly",
): Promise<UserGrowthResponse> {
  return fetchApi<UserGrowthResponse>(`/admin/user-growth?period=${period}`);
}

export async function getAdminUsers(params: {
  page: number;
  limit: number;
  search?: string;
  isSuperAdmin?: string;
}): Promise<PaginatedResponse<AdminUser>> {
  const searchParams = new URLSearchParams({
    page: params.page.toString(),
    limit: params.limit.toString(),
  });
  if (params.search) searchParams.set("search", params.search);
  if (params.isSuperAdmin) {
    searchParams.set("isSuperAdmin", params.isSuperAdmin);
  }
  return fetchApi<PaginatedResponse<AdminUser>>(`/admin/users?${searchParams}`);
}

export async function getAdminUser(id: string): Promise<AdminUser> {
  return fetchApi<AdminUser>(`/admin/users/${id}`);
}

export async function updateAdminUser(
  id: string,
  data: UpdateUserInput,
): Promise<AdminUser> {
  return fetchApi<AdminUser>(`/admin/users/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export async function deleteAdminUser(id: string): Promise<void> {
  await fetchApi<void>(`/admin/users/${id}`, { method: "DELETE" });
}

export async function grantSuperAdmin(id: string): Promise<AdminUser> {
  return fetchApi<AdminUser>(`/admin/users/${id}/super-admin`, {
    method: "POST",
  });
}

export async function revokeSuperAdmin(id: string): Promise<AdminUser> {
  return fetchApi<AdminUser>(`/admin/users/${id}/super-admin`, {
    method: "DELETE",
  });
}

export async function getAdminOrganizations(params: {
  page: number;
  limit: number;
  search?: string;
}): Promise<PaginatedResponse<AdminOrganization>> {
  const searchParams = new URLSearchParams({
    page: params.page.toString(),
    limit: params.limit.toString(),
  });
  if (params.search) searchParams.set("search", params.search);
  return fetchApi<PaginatedResponse<AdminOrganization>>(
    `/admin/organizations?${searchParams}`,
  );
}

export async function getAdminOrganization(
  id: string,
): Promise<AdminOrganization> {
  return fetchApi<AdminOrganization>(`/admin/organizations/${id}`);
}

export async function updateAdminOrganization(
  id: string,
  data: UpdateOrganizationInput,
): Promise<AdminOrganization> {
  return fetchApi<AdminOrganization>(`/admin/organizations/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export async function deleteAdminOrganization(id: string): Promise<void> {
  await fetchApi<void>(`/admin/organizations/${id}`, { method: "DELETE" });
}

export async function getAdminTransactions(params: {
  page: number;
  limit: number;
  search?: string;
  status?: string;
}): Promise<PaginatedResponse<AdminTransaction>> {
  const searchParams = new URLSearchParams({
    page: params.page.toString(),
    limit: params.limit.toString(),
  });
  if (params.search) searchParams.set("search", params.search);
  if (params.status) searchParams.set("status", params.status);
  return fetchApi<PaginatedResponse<AdminTransaction>>(
    `/admin/transactions?${searchParams}`,
  );
}
