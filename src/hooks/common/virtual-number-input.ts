import { useMemo, useState } from "react";

export interface UseVirtualNumberInputOptions {
  initialValue?: string;
  onChange?: (value: string) => void;
  maxDecimals?: number;
  maxValue?: number;
}

export function useVirtualNumberInput(options: UseVirtualNumberInputOptions) {
  const [value, setValue] = useState(options.initialValue ?? "");

  const sanitizedValue = value.replace(/[^0-9.]/g, "");

  const [integerPart, decimalPart = ""] = sanitizedValue.split(".");
  const maxDecimals = options.maxDecimals ?? 2;
  const enteredDecimals = decimalPart.slice(0, maxDecimals);
  const paddingDecimals = enteredDecimals
    .padEnd(maxDecimals, "0")
    .slice(enteredDecimals.length);

  const displayParts = useMemo(() => {
    return {
      integerPart: integerPart || "0",
      enteredDecimals,
      paddingDecimals,
      hasDot: sanitizedValue.includes("."),
    };
  }, [integerPart, enteredDecimals, paddingDecimals, sanitizedValue]);

  const isEmpty = sanitizedValue.length === 0;

  const updateValue = (next: string) => {
    let cleaned = next.replace(/[^0-9.]/g, "");
    if (cleaned.split(".").length > 2) {
      const [first, ...rest] = cleaned.split(".");
      cleaned = `${first}.${rest.join("")}`;
    }
    if (options.maxValue !== undefined) {
      const numeric = Number(cleaned);
      if (!Number.isNaN(numeric) && numeric > options.maxValue) {
        cleaned = String(options.maxValue);
      }
    }
    setValue(cleaned);
    options.onChange?.(cleaned);
  };

  return {
    value: sanitizedValue,
    displayParts,
    isEmpty,
    updateValue,
  };
}
