"use client";

import { useEffect, useState } from "react";

type LocalClockProps = {
  label: string;
  accessibleLabel: string;
};

const formatter = new Intl.DateTimeFormat("fr-FR", {
  timeZone: "Indian/Antananarivo",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

const MINUTE = 60_000;

export function LocalClock({ label, accessibleLabel }: LocalClockProps) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(new Date());
    let interval: ReturnType<typeof setInterval> | undefined;

    tick();
    const timeout = setTimeout(
      () => {
        tick();
        interval = setInterval(tick, MINUTE);
      },
      MINUTE - (Date.now() % MINUTE),
    );

    return () => {
      clearTimeout(timeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <p className="text-label text-muted tabular-nums">
      <span className="sr-only">{accessibleLabel}</span>
      <span aria-hidden="true">{label} · </span>
      <time dateTime={now?.toISOString()}>
        {now ? formatter.format(now) : "--:--"}
      </time>
    </p>
  );
}
