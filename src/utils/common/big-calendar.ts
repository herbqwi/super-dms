import type {
  CalendarCell,
  CalendarEvent,
  CalendarView,
  RangeDays,
  WeekStart,
  WorkingHours,
} from "@/@types/common/big-calendar";
import type { Locale } from "date-fns";

export const MINUTES_PER_SNAP = 15;
export const PIXELS_PER_HOUR = 64;

export const DEFAULT_VISIBLE_HOURS: [number, number] = [8, 20];
export const DEFAULT_WORKING_HOURS: WorkingHours = {
  0: { from: 8, to: 18 },
  1: { from: 8, to: 18 },
  2: { from: 8, to: 18 },
  3: { from: 8, to: 18 },
  4: { from: 8, to: 18 },
  5: { from: 8, to: 18 },
  6: { from: 8, to: 18 },
};

export function calculateSnappedMoveMinutes(
  deltaY: number,
  _originalStartDate: Date,
): number {
  const rawMinutes = (deltaY / PIXELS_PER_HOUR) * 60;
  return Math.round(rawMinutes / MINUTES_PER_SNAP) * MINUTES_PER_SNAP;
}

export function calculateSnappedResizeMinutes(
  deltaY: number,
  _endDate: Date,
  _startDate: Date,
): number {
  const rawMinutes = (deltaY / PIXELS_PER_HOUR) * 60;
  return Math.round(rawMinutes / MINUTES_PER_SNAP) * MINUTES_PER_SNAP;
}

export function getRangeStartDate(
  date: Date,
  rangeDays: RangeDays,
  weekStartsOn: WeekStart,
): Date {
  const normalized = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  );
  if (rangeDays <= 1) return normalized;
  const day = normalized.getDay();
  const diff = (day - weekStartsOn + 7) % 7;
  normalized.setDate(normalized.getDate() - diff);
  return normalized;
}

export function rangeText(
  view: CalendarView,
  selectedDate: Date,
  weekStartsOn: WeekStart,
  locale: Locale,
  rangeDays: RangeDays,
): string {
  if (view === "month") {
    return selectedDate.toLocaleDateString(locale.code ?? undefined, {
      month: "long",
      year: "numeric",
    });
  }

  if (view === "doctor") {
    return selectedDate.toLocaleDateString(locale.code ?? undefined, {
      weekday: "long",
      month: "long",
      day: "numeric",
    });
  }

  const start = getRangeStartDate(selectedDate, rangeDays, weekStartsOn);
  const end = new Date(start);
  end.setDate(start.getDate() + rangeDays - 1);

  const sameMonth = start.getMonth() === end.getMonth();
  const sameYear = start.getFullYear() === end.getFullYear();

  const formatOptions: Intl.DateTimeFormatOptions = sameMonth
    ? { month: "short", day: "numeric" }
    : { month: "short", day: "numeric" };

  const startText = start.toLocaleDateString(
    locale.code ?? undefined,
    formatOptions,
  );
  const endText = end.toLocaleDateString(locale.code ?? undefined, {
    month: "short",
    day: "numeric",
    ...(sameYear ? {} : { year: "numeric" }),
  });

  return `${startText} - ${endText}`;
}

export function getCalendarCells(
  selectedDate: Date,
  weekStartsOn: WeekStart,
): CalendarCell[] {
  const firstOfMonth = new Date(
    selectedDate.getFullYear(),
    selectedDate.getMonth(),
    1,
  );
  const lastOfMonth = new Date(
    selectedDate.getFullYear(),
    selectedDate.getMonth() + 1,
    0,
  );
  const startDay = (firstOfMonth.getDay() - weekStartsOn + 7) % 7;

  const cells: CalendarCell[] = [];
  const startDate = new Date(firstOfMonth);
  startDate.setDate(firstOfMonth.getDate() - startDay);

  for (let i = 0; i < 42; i += 1) {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + i);
    cells.push({
      date,
      day: date.getDate(),
      currentMonth: date.getMonth() === selectedDate.getMonth(),
    });
  }

  const lastCellDate = cells[cells.length - 1]?.date ?? lastOfMonth;
  if (lastCellDate < lastOfMonth) {
    const diff = Math.ceil(
      (lastOfMonth.getTime() - lastCellDate.getTime()) / (24 * 60 * 60 * 1000),
    );
    for (let i = 1; i <= diff; i += 1) {
      const date = new Date(lastCellDate);
      date.setDate(lastCellDate.getDate() + i);
      cells.push({
        date,
        day: date.getDate(),
        currentMonth: false,
      });
    }
  }

  return cells;
}

export function getMonthCellEvents(
  date: Date,
  events: CalendarEvent[],
): Array<CalendarEvent & { position: number }> {
  const dayEvents = events.filter((event) => {
    const eventDate = new Date(event.startDate);
    return (
      eventDate.getFullYear() === date.getFullYear() &&
      eventDate.getMonth() === date.getMonth() &&
      eventDate.getDate() === date.getDate()
    );
  });

  return dayEvents.map((event, index) => ({ ...event, position: index }));
}

export function getVisibleHours(
  visibleHours: [number, number],
  events: CalendarEvent[],
): { hours: number[]; earliestEventHour: number; latestEventHour: number } {
  const [startHour, endHour] = visibleHours;
  let earliest = startHour;
  let latest = endHour;

  for (const event of events) {
    const start = new Date(event.startDate).getHours();
    const end = new Date(event.endDate).getHours() + 1;
    earliest = Math.min(earliest, start);
    latest = Math.max(latest, end);
  }

  const hours = Array.from(
    { length: latest - earliest + 1 },
    (_, i) => earliest + i,
  );

  return {
    hours,
    earliestEventHour: earliest,
    latestEventHour: latest,
  };
}

export function isWorkingHour(
  date: Date,
  hour: number,
  workingHours: WorkingHours,
): boolean {
  const day = date.getDay();
  const working = workingHours[day];
  if (!working) return true;
  return hour >= working.from && hour < working.to;
}

export interface OverlapPosition {
  column: number;
  totalColumns: number;
}

function eventsOverlap(a: CalendarEvent, b: CalendarEvent): boolean {
  const startA = new Date(a.startDate).getTime();
  const endA = new Date(a.endDate).getTime();
  const startB = new Date(b.startDate).getTime();
  const endB = new Date(b.endDate).getTime();
  return startA < endB && startB < endA;
}

export function calculateOverlapPositions(
  events: CalendarEvent[],
): Map<CalendarEvent["id"], OverlapPosition> {
  const sorted = [...events].sort(
    (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime(),
  );

  const result = new Map<CalendarEvent["id"], OverlapPosition>();
  const columns: CalendarEvent[][] = [];

  sorted.forEach((event) => {
    let placed = false;
    for (let i = 0; i < columns.length; i += 1) {
      const column = columns[i];
      const last = column[column.length - 1];
      if (!last || !eventsOverlap(last, event)) {
        column.push(event);
        result.set(event.id, { column: i, totalColumns: 0 });
        placed = true;
        break;
      }
    }
    if (!placed) {
      columns.push([event]);
      result.set(event.id, { column: columns.length - 1, totalColumns: 0 });
    }
  });

  const totalColumns = Math.max(columns.length, 1);
  result.forEach((value, key) => {
    result.set(key, { ...value, totalColumns });
  });

  return result;
}

export function getOverlappingEventStyle(
  event: CalendarEvent,
  firstHour: number,
  position: OverlapPosition,
): { top: string; height: string; left: string; width: string } {
  const start = new Date(event.startDate);
  const end = new Date(event.endDate);
  const duration = (end.getTime() - start.getTime()) / (60 * 1000);
  const startMinutes = start.getHours() * 60 + start.getMinutes();
  const firstHourMinutes = firstHour * 60;
  const topMinutes = startMinutes - firstHourMinutes;
  const top =
    (topMinutes / 60 / (DEFAULT_VISIBLE_HOURS[1] - DEFAULT_VISIBLE_HOURS[0])) *
    100;
  const height =
    (duration / 60 / (DEFAULT_VISIBLE_HOURS[1] - DEFAULT_VISIBLE_HOURS[0])) *
    100;
  const width = 100 / position.totalColumns;
  const left = position.column * width;

  return {
    top: `${top}%`,
    height: `${height}%`,
    left: `${left}%`,
    width: `${width}%`,
  };
}

export function filterEventsByView(
  events: CalendarEvent[],
  selectedDate: Date,
  selectedUserId: string | null,
  view: CalendarView,
  weekStartsOn: WeekStart,
  rangeDays: RangeDays,
): CalendarEvent[] {
  const dateEvents = events.filter((event) => {
    const eventDate = new Date(event.startDate);
    if (view === "month") {
      return (
        eventDate.getMonth() === selectedDate.getMonth() &&
        eventDate.getFullYear() === selectedDate.getFullYear()
      );
    }

    if (view === "doctor") {
      return (
        eventDate.toDateString() === selectedDate.toDateString() &&
        (!selectedUserId || event.dentistId === selectedUserId)
      );
    }

    const start = getRangeStartDate(selectedDate, rangeDays, weekStartsOn);
    const end = new Date(start);
    end.setDate(start.getDate() + rangeDays);
    return eventDate >= start && eventDate < end;
  });

  if (selectedUserId) {
    return dateEvents.filter((event) => event.dentistId === selectedUserId);
  }

  return dateEvents;
}
