import { useState, useEffect } from "react";

/**
 * useDebounce Hook
 * @param value - The value to debounce
 * @param delay - Delay in milliseconds (default: 500ms)
 * @returns debouncedValue - The debounced value
 */
export function useDebounce<T>(value: T, delay = 500): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup timeout if value changes or component unmounts
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}
