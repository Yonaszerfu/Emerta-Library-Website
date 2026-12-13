import { useCallback, useState } from "react";

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      if (item !== null) {
        return typeof initialValue === "string" ? item : JSON.parse(item);
      }
    } catch {
      /* ignore storage access errors */
    }
    return typeof initialValue === "function" ? initialValue() : initialValue;
  });

  const setStoredValue = useCallback(
    (next) => {
      setValue((prev) => {
        const resolved = typeof next === "function" ? next(prev) : next;
        try {
          const toStore = typeof resolved === "string" ? resolved : JSON.stringify(resolved);
          localStorage.setItem(key, toStore);
        } catch {
          /* ignore */
        }
        return resolved;
      });
    },
    [key]
  );

  return [value, setStoredValue];
}
