export const appointments = {
  useUpdateAppointment: () => ({
    isPending: false,
    mutate: (_payload: unknown, options?: { onSuccess?: () => void }) => {
      options?.onSuccess?.();
    },
  }),
};

export const appointmentsKeys = {
  all: ["appointments"] as const,
};
