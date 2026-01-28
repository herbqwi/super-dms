import { create } from "zustand";

export type DialogKey =
  | "appointmentDetails"
  | "transferAppointment"
  | "navigateToAppointment"
  | "mobileSidebar"
  | "payment";

export interface AppointmentDetails {
  id: string | number;
  title?: string;
  patientName: string;
  user: { name: string };
  startDate: string;
  endDate: string;
  invoiceId?: string | null;
  patientId?: string | null;
  treatmentPlanId?: string | null;
  description?: string | null;
  notes?: string | null;
  status: "registered" | "confirmed" | "cancelled" | "completed";
  treatment?: string;
  paymentStatus?: "unpaid" | "partially_paid" | "paid";
  billId?: string;
  patientPhone?: string;
  patientEmail?: string;
  patientBirthDate?: string;
  patientGender?: string;
  patientAddress?: string;
  reservationId?: string;
}

export interface PaymentDialogPayload {
  invoice: unknown;
  source?: string;
  appointmentDetails?: AppointmentDetails;
  defaultStep?: number;
}

export interface TransferAppointmentPayload {
  fromDoctor: { name: string; avatar?: string | null; color: string };
  toDoctor: { name: string; avatar?: string | null; color: string };
  event: { patientName: string };
}

export interface NavigateToAppointmentPayload {
  id: string | number;
  patientId?: string | null;
  treatmentPlanId?: string | null;
  patientName: string;
  user?: { name?: string } | null;
  startDate: string;
  endDate: string;
}

interface DialogState {
  openDialogs: Set<DialogKey>;
  dialogData: Record<string, unknown>;
  dialogExtras: Record<string, unknown>;
  submitHandlers: Set<() => void>;
  isEnterPressed: boolean;
  open: (key: DialogKey, data?: unknown, extras?: unknown) => void;
  close: (key: DialogKey) => void;
  isOpen: (key: DialogKey) => boolean;
  getData: <T = unknown>(key: DialogKey) => T | null;
  getExtras: <T = unknown>(key: DialogKey) => T | null;
  registerDialog: (_id: string, _onClose: () => void) => void;
  unregisterDialog: (_id: string) => void;
  registerSubmitHandler: (handler: () => void) => void;
  unregisterSubmitHandler: (handler: () => void) => void;
  triggerEnterPress: () => void;
}

export const useDialogsStore = create<DialogState>((set, get) => ({
  openDialogs: new Set(),
  dialogData: {},
  dialogExtras: {},
  submitHandlers: new Set(),
  isEnterPressed: false,
  open: (key, data, extras) => {
    set((state) => {
      const openDialogs = new Set(state.openDialogs);
      openDialogs.add(key);
      return {
        openDialogs,
        dialogData: { ...state.dialogData, [key]: data },
        dialogExtras: { ...state.dialogExtras, [key]: extras },
      };
    });
  },
  close: (key) => {
    set((state) => {
      const openDialogs = new Set(state.openDialogs);
      openDialogs.delete(key);
      return { openDialogs };
    });
  },
  isOpen: (key) => get().openDialogs.has(key),
  getData: <T = unknown>(key: DialogKey): T | null =>
    (get().dialogData[key] as T) ?? null,
  getExtras: <T = unknown>(key: DialogKey): T | null =>
    (get().dialogExtras[key] as T) ?? null,
  registerDialog: () => {},
  unregisterDialog: () => {},
  registerSubmitHandler: (handler) => {
    set((state) => {
      const next = new Set(state.submitHandlers);
      next.add(handler);
      return { submitHandlers: next };
    });
  },
  unregisterSubmitHandler: (handler) => {
    set((state) => {
      const next = new Set(state.submitHandlers);
      next.delete(handler);
      return { submitHandlers: next };
    });
  },
  triggerEnterPress: () => {
    const handlers = Array.from(get().submitHandlers);
    handlers.forEach((handler) => handler());
    set({ isEnterPressed: true });
    setTimeout(() => set({ isEnterPressed: false }), 150);
  },
}));
