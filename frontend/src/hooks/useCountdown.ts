import { useEffect, useState } from "react";

type Countdown = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function formatCountdown(target: Date): Countdown {
  const diff = Math.max(0, target.getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60)
  };
}

export function useCountdown(target: Date) {
  const [countdown, setCountdown] = useState<Countdown>(() =>
    formatCountdown(target)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(formatCountdown(target));
    }, 1000);

    return () => window.clearInterval(id);
  }, [target]);

  return countdown;
}
