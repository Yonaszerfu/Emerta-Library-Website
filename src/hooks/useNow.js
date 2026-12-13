import { useEffect, useState } from "react";
import { getNairobiNow } from "../utils/ethiopianDate.js";

export function useNow(intervalMs = 60000) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => {
      setNow(new Date());
    }, intervalMs);

    // Also schedule exact tick right after local midnight in Africa/Nairobi
    let midnightTimeout = null;
    function scheduleMidnightTick() {
      const n = getNairobiNow(new Date());
      const msToMidnight = ((24 * 3600) - (n.hour * 3600 + n.minute * 60 + n.second)) * 1000 + 1500;
      midnightTimeout = setTimeout(() => {
        setNow(new Date());
        scheduleMidnightTick();
      }, Math.max(2000, msToMidnight));
    }
    scheduleMidnightTick();

    return () => {
      clearInterval(id);
      if (midnightTimeout) clearTimeout(midnightTimeout);
    };
  }, [intervalMs]);

  return now;
}
