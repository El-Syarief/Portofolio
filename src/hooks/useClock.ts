import { useEffect, useState } from 'react';

function formatJakartaTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    const now = new Date();
    return now.toTimeString().slice(0, 8);
  }
}

export function useClock(): string {
  const [time, setTime] = useState<string>(() => formatJakartaTime());

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(formatJakartaTime());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}
