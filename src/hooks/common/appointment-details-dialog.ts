import { useCallback, useMemo } from "react";

import { useDialogsStore, type AppointmentDetails } from "@/stores/dialogs";

const STATUS_LABELS: Record<AppointmentDetails["status"], string> = {
  registered: "Registered",
  confirmed: "Confirmed",
  cancelled: "Cancelled",
  completed: "Completed",
};

export function useAppointmentDetailsDialog() {
  const appointment = useDialogsStore((state) =>
    state.getData<AppointmentDetails>("appointmentDetails"),
  );
  const isOpen = useDialogsStore((state) => state.isOpen("appointmentDetails"));
  const openDialog = useDialogsStore((state) => state.open);
  const closeDialog = useDialogsStore((state) => state.close);

  const open = useCallback(
    (data: AppointmentDetails) => openDialog("appointmentDetails", data),
    [openDialog],
  );

  const close = useCallback(
    () => closeDialog("appointmentDetails"),
    [closeDialog],
  );

  const formatAppointmentDate = useCallback((details: AppointmentDetails) => {
    const date = new Date(details.startDate);
    return date.toLocaleDateString(undefined, {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  }, []);

  const formatAppointmentTime = useCallback((details: AppointmentDetails) => {
    const start = new Date(details.startDate);
    const end = new Date(details.endDate);
    const startText = start.toLocaleTimeString(undefined, {
      hour: "numeric",
      minute: "2-digit",
    });
    const endText = end.toLocaleTimeString(undefined, {
      hour: "numeric",
      minute: "2-digit",
    });
    return `${startText} - ${endText}`;
  }, []);

  return {
    appointment,
    isOpen,
    open,
    close,
    statusLabels: STATUS_LABELS,
    formatAppointmentDate,
    formatAppointmentTime,
  };
}
