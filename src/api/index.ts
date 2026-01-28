export * from "./admin";
export * from "./auth";
export * from "./user-preferences";

export const api = {
  invoices: {
    useGetInvoices: (_params?: unknown, _options?: { enabled?: boolean }) => ({
      data: { data: [] as Array<{ id: string; [key: string]: unknown }> },
      isLoading: false,
      refetch: async () => ({ data: { data: [] as Array<{ id: string }> } }),
    }),
  },
  patientAttachments: {
    useGetPatientAttachments: (
      _params?: { patientId?: string },
      _options?: { enabled?: boolean },
    ) => ({
      data: {
        data: [] as Array<{
          id: string;
          filename: string;
          url: string;
          thumbnailUrl?: string;
        }>,
      },
      isLoading: false,
    }),
  },
};
