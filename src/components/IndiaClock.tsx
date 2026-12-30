"use client";

import { useEffect, useState } from "react";

function formatIST(date: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  })
    .format(date)
    .toUpperCase();
}

export function IndiaClock({ className = "" }: { className?: string }) {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const update = () => setTime(formatIST(new Date()));
    update();
    const id = window.setInterval(update, 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span
      className={`inline-flex items-center gap-2 text-[0.66rem] font-medium uppercase tracking-[0.18em] tabular-nums ${className}`}
      aria-label="Current Indian Standard Time"
    >
      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
      <span>IST</span>
      <span className="opacity-45">·</span>
      <span>{time || "--:--"}</span>
    </span>
  );
}
