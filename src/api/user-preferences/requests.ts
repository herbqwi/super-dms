import type {
  UpdateUserPreferencesRequest,
  UserPreferencesResponse,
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

export async function getUserPreferencesFn(): Promise<UserPreferencesResponse> {
  return fetchApi<UserPreferencesResponse>("/user-preferences");
}

export async function updateUserPreferencesFn(
  body: UpdateUserPreferencesRequest,
): Promise<UserPreferencesResponse> {
  return fetchApi<UserPreferencesResponse>("/user-preferences", {
    method: "PATCH",
    body: JSON.stringify(body),
  });
}
