import { useEffect, useState } from 'react';
import { site } from '../data/site';

function format(timeZone) {
  try {
    const now = new Date();
    const time = new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(now);
    const offset =
      new Intl.DateTimeFormat('en-US', { timeZone, timeZoneName: 'shortOffset' })
        .formatToParts(now)
        .find((p) => p.type === 'timeZoneName')?.value ?? '';
    return `${time} ${offset}`;
  } catch {
    return '';
  }
}

/** Live local-time readout: "INDIA 18:32:06 GMT+5:30" */
export default function Clock({ className = '' }) {
  const { label, timeZone } = site.location;
  const [time, setTime] = useState(() => format(timeZone));

  useEffect(() => {
    const id = setInterval(() => setTime(format(timeZone)), 1000);
    return () => clearInterval(id);
  }, [timeZone]);

  return (
    <div className={`clock ${className}`}>
      <span className="clock__place">{label}</span>
      <span className="clock__time" aria-hidden="true">{time}</span>
    </div>
  );
}
