import { useMemo, useRef, useState } from "react";

import { useVirtualizer } from "@tanstack/react-virtual";

import { COUNTRIES, type Country } from "@/constants/common/countries";

interface PhoneInputOptions {
  defaultCountryCode?: string;
  value?: string;
  onChange?: (value: string) => void;
}

export function usePhoneInput(options: PhoneInputOptions) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const scrollElementRef = useRef<HTMLDivElement | null>(null);

  const selectedCountry = useMemo(() => {
    if (options.defaultCountryCode) {
      const match = COUNTRIES.find(
        (country) => country.code === options.defaultCountryCode,
      );
      if (match) return match;
    }
    return COUNTRIES[0];
  }, [options.defaultCountryCode]);

  const [currentCountry, setCurrentCountry] =
    useState<Country>(selectedCountry);
  const [phoneNumber, setPhoneNumber] = useState(options.value ?? "");
  const [highlightedIndex, setHighlightedIndex] = useState(0);

  const filteredCountries = useMemo(() => {
    if (!searchQuery) return COUNTRIES;
    const query = searchQuery.toLowerCase();
    return COUNTRIES.filter((country) =>
      `${country.name} ${country.dialCode}`.toLowerCase().includes(query),
    );
  }, [searchQuery]);

  const virtualizer = useVirtualizer({
    count: filteredCountries.length,
    getScrollElement: () => scrollElementRef.current,
    estimateSize: () => 44,
    overscan: 8,
  });

  const getCountryLabel = (country: Country) => country.name;

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (open) {
      requestAnimationFrame(() => searchInputRef.current?.focus());
    }
  };

  const handleCountrySelect = (country: Country) => {
    setCurrentCountry(country);
    setIsOpen(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!filteredCountries.length) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlightedIndex((prev) =>
        Math.min(prev + 1, filteredCountries.length - 1),
      );
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlightedIndex((prev) => Math.max(prev - 1, 0));
    }
    if (event.key === "Enter") {
      event.preventDefault();
      const selected = filteredCountries[highlightedIndex];
      if (selected) handleCountrySelect(selected);
    }
  };

  const setScrollElement = (element: HTMLDivElement | null) => {
    scrollElementRef.current = element;
  };

  const handlePhoneNumberChange = (value: string) => {
    setPhoneNumber(value);
    options.onChange?.(value);
  };

  return {
    isOpen,
    handleOpenChange,
    searchQuery,
    setSearchQuery,
    searchInputRef,
    setScrollElement,
    filteredCountries,
    selectedCountry: currentCountry,
    highlightedIndex,
    virtualizer,
    getCountryLabel,
    handleCountrySelect,
    handleKeyDown,
    phoneNumber,
    handlePhoneNumberChange,
  };
}
