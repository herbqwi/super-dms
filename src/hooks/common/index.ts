import { useEffect, useState } from "react";

import { useCountDown } from "./use-count-down";

export function useBreakpoint() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window === "undefined" ? false : window.innerWidth < 768,
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return { isMobile };
}

export function useDirection() {
  const [direction, setDirection] = useState<"rtl" | "ltr">(() => {
    if (typeof document === "undefined") return "ltr";
    return document.documentElement.dir === "rtl" ? "rtl" : "ltr";
  });

  useEffect(() => {
    if (typeof document === "undefined") return;
    const observer = new MutationObserver(() => {
      setDirection(document.documentElement.dir === "rtl" ? "rtl" : "ltr");
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["dir"],
    });
    return () => observer.disconnect();
  }, []);

  return direction;
}

export function useCurrentTime() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return now;
}

export function usePermissions() {
  return {
    hasPermission: (_p?: unknown) => true,
    hasAnyPermission: (_ps?: unknown[]) => true,
    hasAllPermissions: (_ps?: unknown[]) => true,
  };
}

export { useCountDown };

export type { CountDownSegment } from "./use-count-down";

export * from "./simple-date-picker";
