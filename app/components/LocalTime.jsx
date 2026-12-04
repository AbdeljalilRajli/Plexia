import { useEffect, useState } from "react";

// The studio's local time, Marrakesh (Africa/Casablanca). Rendered after hydration
// so the prerendered page and the browser never disagree.
export default function LocalTime({ className = "" }) {
  const [time, setTime] = useState(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Casablanca" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className={className}>
      Marrakesh <span className="num">{time ?? "--:--"}</span>
    </span>
  );
}
