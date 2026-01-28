import { createAuthClient } from "better-auth/react";

const AUTH_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "").replace(
  /\/$/,
  "",
);

export const authClient = createAuthClient({
  baseURL: AUTH_BASE_URL,
  fetchOptions: {
    credentials: "include",
  },
});

export type SessionData = typeof authClient.$Infer.Session;
