import React, { useEffect, useState } from 'react';

/* player photo; without a photo (or when it fails to load) a man icon is shown */
export default function PlayerAvatar({ src, name, size = 'w-10 h-10', ring = '' }) {
  const [bad, setBad] = useState(false);
  useEffect(() => { setBad(false); }, [src]);
  const base = `${size} rounded-full overflow-hidden shrink-0 ${ring}`;
  if (src && !bad) {
    return <img src={src} alt={name || ''} className={`${base} object-cover`} onError={() => setBad(true)} />;
  }
  return (
    <span role="img" aria-label={name || 'Player'} className={`${base} grid place-items-center bg-white/10 text-[#93a0bd]`}>
      <svg viewBox="0 0 24 24" className="w-3/5 h-3/5" fill="currentColor" aria-hidden="true">
        <circle cx="12" cy="8" r="4.2" />
        <path d="M3.5 21c0-4.6 3.8-7.6 8.5-7.6s8.5 3 8.5 7.6z" />
      </svg>
    </span>
  );
}