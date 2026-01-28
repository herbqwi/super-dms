export type CalendarView = "range" | "month" | "doctor";

export type RangeDays = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type WeekStart = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export type EventColor =
  | "blue"
  | "green"
  | "red"
  | "yellow"
  | "purple"
  | "gray"
  | "orange";

export interface CalendarUser {
  id: string;
  name: string;
}

export interface CalendarDoctor {
  id: string;
  name: string;
  specialty?: string;
  color: string;
  avatar?: string | null;
}

export interface CalendarEvent {
  id: string | number;
  title: string;
  startDate: string;
  endDate: string;
  patientName: string;
  dentistId?: string | null;
  description?: string | null;
  color: EventColor;
  user: CalendarUser;
  patientId?: string | null;
  treatmentPlanId?: string | null;
}

export interface WorkingHoursSlot {
  from: number;
  to: number;
}

export type WorkingHours = Record<number, WorkingHoursSlot | null>;

export interface CalendarCell {
  date: Date;
  day: number;
  currentMonth: boolean;
}

export interface BigCalendarRenderers {
  renderHeaderActions?: () => React.ReactNode;
  doctorViewEmptyState?: {
    title?: string;
    description?: string;
  };
}

export interface BigCalendarClassNames {
  root?: string;
  header?: string;
  viewContainer?: string;
  rangeView?: string;
  dayView?: string;
  weekView?: string;
  monthView?: string;
  doctorView?: string;
}

export interface BigCalendarProps {
  events: CalendarEvent[];
  users?: CalendarUser[];
  doctors?: CalendarDoctor[];
  view?: CalendarView;
  defaultView?: CalendarView;
  onViewChange?: (view: CalendarView) => void;
  rangeDays?: RangeDays;
  defaultRangeDays?: RangeDays;
  onRangeDaysChange?: (range: RangeDays) => void;
  selectedDate?: Date;
  defaultSelectedDate?: Date;
  onSelectedDateChange?: (date: Date) => void;
  selectedUserId?: string | null;
  defaultSelectedUserId?: string | null;
  onSelectedUserIdChange?: (userId: string | null) => void;
  weekStartsOn?: WeekStart;
  visibleHours?: [number, number];
  workingHours?: WorkingHours;
  badgeVariant?: "colored" | "outlined";
  disableDragDrop?: boolean;
  onEventPress?: (event: CalendarEvent) => void;
  onEventDrop?: (
    event: CalendarEvent,
    newStartDate: Date,
    newEndDate: Date,
  ) => void;
  onEventResize?: (event: CalendarEvent, newEndDate: Date) => void;
  onEventDoctorChange?: (
    event: CalendarEvent,
    newDoctorId: string,
    newStartDate: Date,
    newEndDate: Date,
  ) => void;
  onEventsDelete?: (events: CalendarEvent[]) => void;
  onDatePress?: (date: Date) => void;
  onTimeSlotPress?: (date: Date, hour: number, minute: number) => void;
  onTimeSlotWithDoctorPress?: (
    date: Date,
    hour: number,
    minute: number,
    doctorId: string,
  ) => void;
  onFullScreenToggle?: () => void;
  isFullScreen?: boolean;
  className?: string;
  classNames?: BigCalendarClassNames;
  renderers?: BigCalendarRenderers;
  showViewSwitcher?: boolean;
  showDateNavigator?: boolean;
  showFullScreenButton?: boolean;
  showCountSection?: boolean;
}
