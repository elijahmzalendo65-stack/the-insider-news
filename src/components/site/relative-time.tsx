import { useEffect, useState } from "react";
import { formatRelative, isRecent } from "@/lib/time";

interface RelativeTimeProps {
  date: string;
  className?: string;
}

/**
 * Live-updating timestamp. Counts up "1 second ago" -> "5 minutes ago" -> ...
 * and switches to an absolute date ("11:00 AM, 17th June 2026") after 24h.
 */
export function RelativeTime({ date, className }: RelativeTimeProps) {
  const [, setTick] = useState(0);

  useEffect(() => {
    if (!isRecent(date)) return;
    const interval = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(interval);
  }, [date]);

  return (
    <time dateTime={date} className={className}>
      {formatRelative(date)}
    </time>
  );
}
