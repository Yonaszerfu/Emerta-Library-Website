import { useCallback, useState } from "react";

export function useSessionStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const item = sessionStorage.getItem(key);
      if (item !== null) {
        return typeof initialValue === "string" ? item : JSON.parse(item);
      }
    } catch {
      /* ignore private-mode or file:// storage errors */
    }
    return typeof initialValue === "function" ? initialValue() : initialValue;
  });

  const setStoredValue = useCallback(
    (next) => {
      setValue((prev) => {
        const resolved = typeof next === "function" ? next(prev) : next;
        try {
          const toStore = typeof resolved === "string" ? resolved : JSON.stringify(resolved);
          sessionStorage.setItem(key, toStore);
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
