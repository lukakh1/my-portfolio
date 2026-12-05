"use client";

import { useEffect, useState } from "react";

const fmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Tbilisi",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

/**
 * Local time in Tbilisi, HH:MM. No seconds: a ticking seconds counter would be
 * the one perpetual motion left on the page. A stable placeholder renders on
 * the server and first client paint, so there is no hydration mismatch.
 */
export function FrameClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setTime(fmt.format(new Date()));
    update();
    const id = window.setInterval(update, 15_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <time className="frame-clock" data-copy-ignore>
      {time ?? "--:--"}
    </time>
  );
}
