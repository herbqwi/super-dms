import { useMemo, useState } from "react";

import type {
  CalendarDoctor,
  CalendarEvent,
  CalendarUser,
  CalendarView,
  RangeDays,
  WeekStart,
  WorkingHours,
} from "@/@types/common/big-calendar";
import { filterEventsByView } from "@/utils/common/big-calendar";

export interface UseBigCalendarOptions {
  events: CalendarEvent[];
  users?: CalendarUser[];
  doctors?: CalendarDoctor[];
  view?: CalendarView;
  defaultView?: CalendarView;
  onViewChange?: (view: CalendarView) => void;
  rangeDays?: RangeDays;
  defaultRangeDays?: RangeDays;
  onRangeDaysChange?: (rangeDays: RangeDays) => void;
  selectedDate?: Date;
  defaultSelectedDate?: Date;
  onSelectedDateChange?: (date: Date) => void;
  selectedUserId?: string | null;
  defaultSelectedUserId?: string | null;
  onSelectedUserIdChange?: (userId: string | null) => void;
  weekStartsOn: WeekStart;
  visibleHours: [number, number];
  workingHours: WorkingHours;
  badgeVariant?: "colored" | "outlined";
}

export interface UseBigCalendarReturn {
  events: CalendarEvent[];
  filteredEvents: CalendarEvent[];
  doctors?: CalendarDoctor[];
  users?: CalendarUser[];
  view: CalendarView;
  setView: (view: CalendarView) => void;
  rangeDays: RangeDays;
  setRangeDays: (rangeDays: RangeDays) => void;
  selectedDate: Date;
  setSelectedDate: (date: Date) => void;
  selectedUserId: string | null;
  setSelectedUserId: (userId: string | null) => void;
  weekStartsOn: WeekStart;
  visibleHours: [number, number];
  workingHours: WorkingHours;
  badgeVariant?: "colored" | "outlined";
  goToToday: () => void;
  goToPrevious: () => void;
  goToNext: () => void;
}

export function useBigCalendar(
  options: UseBigCalendarOptions,
): UseBigCalendarReturn {
  const [internalView, setInternalView] = useState<CalendarView>(
    options.defaultView ?? "range",
  );
  const [internalRangeDays, setInternalRangeDays] = useState<RangeDays>(
    options.defaultRangeDays ?? 1,
  );
  const [internalSelectedDate, setInternalSelectedDate] = useState<Date>(
    options.defaultSelectedDate ?? new Date(),
  );
  const [internalSelectedUserId, setInternalSelectedUserId] = useState<
    string | null
  >(options.defaultSelectedUserId ?? null);

  const view = options.view ?? internalView;
  const rangeDays = options.rangeDays ?? internalRangeDays;
  const selectedDate = options.selectedDate ?? internalSelectedDate;
  const selectedUserId = options.selectedUserId ?? internalSelectedUserId;

  const setView = (next: CalendarView) => {
    if (options.onViewChange) {
      options.onViewChange(next);
    } else {
      setInternalView(next);
    }
  };

  const setRangeDays = (next: RangeDays) => {
    if (options.onRangeDaysChange) {
      options.onRangeDaysChange(next);
    } else {
      setInternalRangeDays(next);
    }
  };

  const setSelectedDate = (next: Date) => {
    if (options.onSelectedDateChange) {
      options.onSelectedDateChange(next);
    } else {
      setInternalSelectedDate(next);
    }
  };

  const setSelectedUserId = (next: string | null) => {
    if (options.onSelectedUserIdChange) {
      options.onSelectedUserIdChange(next);
    } else {
      setInternalSelectedUserId(next);
    }
  };

  const goToToday = () => setSelectedDate(new Date());

  const goToPrevious = () => {
    const next = new Date(selectedDate);
    if (view === "month") {
      next.setMonth(selectedDate.getMonth() - 1);
    } else {
      next.setDate(selectedDate.getDate() - rangeDays);
    }
    setSelectedDate(next);
  };

  const goToNext = () => {
    const next = new Date(selectedDate);
    if (view === "month") {
      next.setMonth(selectedDate.getMonth() + 1);
    } else {
      next.setDate(selectedDate.getDate() + rangeDays);
    }
    setSelectedDate(next);
  };

  const filteredEvents = useMemo(() => {
    return filterEventsByView(
      options.events,
      selectedDate,
      selectedUserId,
      view,
      options.weekStartsOn,
      rangeDays,
    );
  }, [
    options.events,
    selectedDate,
    selectedUserId,
    view,
    options.weekStartsOn,
    rangeDays,
  ]);

  return {
    events: options.events,
    filteredEvents,
    doctors: options.doctors,
    users: options.users,
    view,
    setView,
    rangeDays,
    setRangeDays,
    selectedDate,
    setSelectedDate,
    selectedUserId,
    setSelectedUserId,
    weekStartsOn: options.weekStartsOn,
    visibleHours: options.visibleHours,
    workingHours: options.workingHours,
    badgeVariant: options.badgeVariant,
    goToToday,
    goToPrevious,
    goToNext,
  };
}
