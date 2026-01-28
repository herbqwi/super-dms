import { useMemo, useRef, useState } from "react";

export type DateTimeSelectionMode = "hour" | "minute";

interface DateTimePickerOptions {
  value?: Date | null;
  onChange?: (date: Date | null) => void;
  duration?: number;
  locale: string;
  mode: "date" | "time" | "datetime";
}

export interface UseDateTimePickerReturn {
  selectedDate: Date | null;
  month: Date;
  monthName: string;
  daysInMonth: number;
  prevMonthTrailingDays: number[];
  nextMonthLeadingDays: number[];
  hours: number;
  minutes: number;
  isAm: boolean;
  selectedDuration?: number;
  durationHours: number;
  durationMinutes: number;
  selectionMode: DateTimeSelectionMode;
  clockRef: React.RefObject<HTMLDivElement | null>;
  setSelectionMode: (mode: DateTimeSelectionMode) => void;
  handleDateSelect: (day: number) => void;
  handleDateSelectWithOffset: (day: number, monthOffset: number) => void;
  isSelectedDay: (day: number, monthOffset?: number) => boolean;
  isToday: (day: number, monthOffset?: number) => boolean;
  prevMonth: () => void;
  nextMonth: () => void;
  toggleAmPm: (isAm: boolean) => void;
  setTimeFromAngle: (angle: number, mode: DateTimeSelectionMode) => void;
  handleFlexibleDateInput: (input: string) => boolean;
  handleFlexibleTimeInput: (input: string) => boolean;
  handleDurationInput: (input: string) => boolean;
  selectDuration: (minutes: number) => void;
  handleDurationSelect: (minutes: number) => void;
  getFinalDateTime: () => Date | null;
  dateInputError: boolean;
  timeInputError: boolean;
}

function buildMonthDays(month: Date) {
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const firstDay = new Date(year, monthIndex, 1);
  const startDay = firstDay.getDay();
  const prevMonth = new Date(year, monthIndex, 0);
  const prevMonthDays = prevMonth.getDate();
  const prevMonthTrailingDays = Array.from(
    { length: startDay },
    (_, i) => prevMonthDays - startDay + i + 1,
  );
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const totalCells = 42;
  const remaining = totalCells - prevMonthTrailingDays.length - daysInMonth;
  const nextMonthLeadingDays = Array.from(
    { length: remaining },
    (_, i) => i + 1,
  );
  return { daysInMonth, prevMonthTrailingDays, nextMonthLeadingDays };
}

export function useDateTimePicker(
  options: DateTimePickerOptions,
): UseDateTimePickerReturn {
  const [internalDate, setInternalDate] = useState<Date | null>(
    options.value ?? null,
  );
  const selectedDate = options.value ?? internalDate;
  const initialDate = selectedDate ?? new Date();

  const [month, setMonth] = useState<Date>(
    () => new Date(initialDate.getFullYear(), initialDate.getMonth(), 1),
  );
  const [hours, setHours] = useState<number>(initialDate.getHours());
  const [minutes, setMinutes] = useState<number>(initialDate.getMinutes());
  const [selectionMode, setSelectionMode] =
    useState<DateTimeSelectionMode>("hour");
  const [selectedDuration, setSelectedDuration] = useState<number | undefined>(
    options.duration,
  );
  const clockRef = useRef<HTMLDivElement>(null);

  const { daysInMonth, prevMonthTrailingDays, nextMonthLeadingDays } = useMemo(
    () => buildMonthDays(month),
    [month],
  );

  const monthName = month.toLocaleString(options.locale, {
    month: "long",
    year: "numeric",
  });

  const isAm = hours < 12;

  const setSelected = (date: Date | null) => {
    if (options.onChange) {
      options.onChange(date);
    } else {
      setInternalDate(date);
    }
  };

  const handleDateSelect = (day: number) => {
    const next = new Date(
      month.getFullYear(),
      month.getMonth(),
      day,
      hours,
      minutes,
    );
    setSelected(next);
  };

  const handleDateSelectWithOffset = (day: number, offset: number) => {
    const next = new Date(
      month.getFullYear(),
      month.getMonth() + offset,
      day,
      hours,
      minutes,
    );
    setSelected(next);
  };

  const isSelectedDay = (day: number, offset = 0) => {
    if (!selectedDate) return false;
    const date = new Date(month.getFullYear(), month.getMonth() + offset, day);
    return date.toDateString() === selectedDate.toDateString();
  };

  const isToday = (day: number, offset = 0) => {
    const date = new Date(month.getFullYear(), month.getMonth() + offset, day);
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const prevMonth = () => {
    setMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const toggleAmPm = (nextIsAm: boolean) => {
    setHours((prev) => {
      if (nextIsAm && prev >= 12) return prev - 12;
      if (!nextIsAm && prev < 12) return prev + 12;
      return prev;
    });
  };

  const setTimeFromAngle = (angle: number, mode: DateTimeSelectionMode) => {
    if (mode === "hour") {
      const hour = Math.round(angle / 30) % 12;
      const adjusted = isAm
        ? hour === 0
          ? 12
          : hour
        : (hour === 0 ? 12 : hour) + 12;
      setHours(adjusted % 24);
    } else {
      const minute = Math.round(angle / 6) % 60;
      setMinutes(minute);
    }
  };

  const handleFlexibleDateInput = (input: string) => {
    const parsed = new Date(input);
    if (Number.isNaN(parsed.getTime())) return false;
    setSelected(parsed);
    return true;
  };

  const handleFlexibleTimeInput = (input: string) => {
    const [h, m] = input.split(":");
    const hour = Number(h);
    const minute = Number(m ?? "0");
    if (Number.isNaN(hour) || Number.isNaN(minute)) return false;
    setHours(Math.min(Math.max(hour, 0), 23));
    setMinutes(Math.min(Math.max(minute, 0), 59));
    return true;
  };

  const handleDurationInput = (input: string) => {
    const [h, m] = input.split(":");
    const hour = Number(h);
    const minute = Number(m ?? "0");
    if (Number.isNaN(hour) || Number.isNaN(minute)) return false;
    setSelectedDuration(hour * 60 + minute);
    return true;
  };

  const selectDuration = (minutesValue: number) => {
    setSelectedDuration(minutesValue);
  };

  const getFinalDateTime = () => {
    if (options.mode === "time") {
      const base = selectedDate ?? new Date();
      return new Date(
        base.getFullYear(),
        base.getMonth(),
        base.getDate(),
        hours,
        minutes,
      );
    }
    if (!selectedDate) return null;
    return new Date(
      selectedDate.getFullYear(),
      selectedDate.getMonth(),
      selectedDate.getDate(),
      hours,
      minutes,
    );
  };

  const durationHours =
    selectedDuration !== undefined ? Math.floor(selectedDuration / 60) : 0;
  const durationMinutes =
    selectedDuration !== undefined ? selectedDuration % 60 : 0;

  return {
    selectedDate,
    month,
    monthName,
    daysInMonth,
    prevMonthTrailingDays,
    nextMonthLeadingDays,
    hours,
    minutes,
    isAm,
    selectedDuration,
    durationHours,
    durationMinutes,
    selectionMode,
    clockRef,
    setSelectionMode,
    handleDateSelect,
    handleDateSelectWithOffset,
    isSelectedDay,
    isToday,
    prevMonth,
    nextMonth,
    toggleAmPm,
    setTimeFromAngle,
    handleFlexibleDateInput,
    handleFlexibleTimeInput,
    handleDurationInput,
    selectDuration,
    handleDurationSelect: selectDuration,
    getFinalDateTime,
    dateInputError: false,
    timeInputError: false,
  };
}
