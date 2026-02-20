import { useState, useEffect } from 'react';

export default function CountdownBadge({ expiresAt, onExpired }) {
  const [remaining, setRemaining] = useState(null);

  useEffect(() => {
    const update = () => {
      const now = Date.now();
      const exp = new Date(expiresAt).getTime();
      const diff = Math.max(0, Math.floor((exp - now) / 1000));
      setRemaining(diff);
      if (diff <= 0) onExpired?.();
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [expiresAt, onExpired]);

  if (remaining === null || remaining <= 0) return null;

  const m = Math.floor(remaining / 60);
  const s = remaining % 60;
  const isLow = remaining < 120;

  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium"
      style={{
        background: isLow ? 'rgba(240,91,91,0.2)' : '#26304A',
        color: isLow ? '#F05B5B' : '#AAB3C5',
      }}
    >
      Rate: {m}:{s.toString().padStart(2, '0')}
    </span>
  );
}
