import { useState, useEffect } from "react";

export const useCountdown = (duration = 120) => {
  const [endTime, setEndTime] = useState(() => Date.now() + duration * 1000);

  const [seconds, setSeconds] = useState(duration);

  useEffect(() => {
    const interval = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));

      setSeconds(remaining);

      if (remaining === 0) clearInterval(interval);
    }, 1000);

    return () => clearInterval(interval);
  }, [endTime]);

  const reset = () => {
    setEndTime(Date.now() + duration * 1000);
    setSeconds(duration);
  };

  return {
    seconds,
    isFinished: seconds === 0,
    reset,
  };
};
