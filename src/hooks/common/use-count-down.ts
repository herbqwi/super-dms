import { useEffect, useState } from "react";

export interface CountDownSegment {
  label: string;
  value: number;
}

interface UseCountDownOptions {
  targetDate: Date;
  onDisplaySegmentsChange?: (segments: CountDownSegment[]) => void;
}

function buildSegments(targetDate: Date): CountDownSegment[] {
  const now = new Date();
  const diff = Math.max(0, targetDate.getTime() - now.getTime());
  const totalSeconds = Math.floor(diff / 1000);

  const days = Math.floor(totalSeconds / (24 * 3600));
  const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return [
    { label: "days", value: days },
    { label: "hours", value: hours },
    { label: "minutes", value: minutes },
    { label: "seconds", value: seconds },
  ];
}

export function useCountDown(options: UseCountDownOptions) {
  const getSegments = () => buildSegments(options.targetDate);
  const [segments, setSegments] = useState<CountDownSegment[]>(getSegments);

  useEffect(() => {
    const tick = () => {
      const next = getSegments();
      setSegments(next);
      options.onDisplaySegmentsChange?.(next);
    };

    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [options.targetDate, options.onDisplaySegmentsChange]);

  return {
    displaySegments: segments,
  };
}
