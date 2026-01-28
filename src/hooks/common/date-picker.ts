import { useMemo, useState } from "react";

interface DatePickerOptions {
  value?: Date | null;
  onChange?: (date: Date | null) => void;
  locale: string;
}

export function useDatePicker(options: DatePickerOptions) {
  const [internalDate, setInternalDate] = useState<Date | null>(null);
  const selectedDate = options.value ?? internalDate;
  const [month, setMonth] = useState<Date>(() =>
    selectedDate ? new Date(selectedDate) : new Date(),
  );

  const daysInMonth = useMemo(() => {
    return new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  }, [month]);

  const monthName = month.toLocaleString(options.locale, {
    month: "long",
    year: "numeric",
  });

  const prevMonthTrailingDays = useMemo(() => {
    const firstDay = new Date(month.getFullYear(), month.getMonth(), 1);
    const startDay = firstDay.getDay();
    const prevMonth = new Date(month.getFullYear(), month.getMonth(), 0);
    const days = prevMonth.getDate();
    return Array.from({ length: startDay }, (_, i) => days - startDay + i + 1);
  }, [month]);

  const nextMonthLeadingDays = useMemo(() => {
    const totalCells = 42;
    const used = prevMonthTrailingDays.length + daysInMonth;
    const count = totalCells - used;
    return Array.from({ length: count }, (_, i) => i + 1);
  }, [prevMonthTrailingDays.length, daysInMonth]);

  const selectDate = (date: Date | null) => {
    if (options.onChange) {
      options.onChange(date);
    } else {
      setInternalDate(date);
    }
  };

  const handleDateSelect = (day: number) => {
    const date = new Date(month.getFullYear(), month.getMonth(), day);
    selectDate(date);
  };

  const handleDateSelectWithOffset = (day: number, monthOffset: number) => {
    const date = new Date(
      month.getFullYear(),
      month.getMonth() + monthOffset,
      day,
    );
    selectDate(date);
  };

  const isSelectedDay = (day: number, monthOffset = 0) => {
    if (!selectedDate) return false;
    const date = new Date(
      month.getFullYear(),
      month.getMonth() + monthOffset,
      day,
    );
    return date.toDateString() === selectedDate.toDateString();
  };

  const isToday = (day: number, monthOffset = 0) => {
    const date = new Date(
      month.getFullYear(),
      month.getMonth() + monthOffset,
      day,
    );
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const prevMonth = () => {
    setMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const nextMonth = () => {
    setMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const clearDate = () => selectDate(null);

  const dateInputError = false;

  return {
    selectedDate,
    month,
    setMonth,
    monthName,
    daysInMonth,
    prevMonthTrailingDays,
    nextMonthLeadingDays,
    handleDateSelect,
    handleDateSelectWithOffset,
    isSelectedDay,
    isToday,
    prevMonth,
    nextMonth,
    clearDate,
    dateInputError,
  };
}
