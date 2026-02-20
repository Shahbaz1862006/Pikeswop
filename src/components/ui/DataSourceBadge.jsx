import { useState, useEffect } from 'react';
import { getLastDataSource } from '../../data/api.js';
import { SHOW_DATA_SOURCE_BADGE } from '../../data/config.js';

export default function DataSourceBadge() {
  const [source, setSource] = useState(getLastDataSource);

  useEffect(() => {
    const handler = (e) => setSource(e.detail);
    window.addEventListener('pikeswop-datasource', handler);
    return () => window.removeEventListener('pikeswop-datasource', handler);
  }, []);

  if (!SHOW_DATA_SOURCE_BADGE || import.meta.env.PROD) return null;
  return (
    <span
      className="fixed top-4 right-4 z-50 px-2 py-1 rounded text-xs font-medium"
      style={{
        background: source === 'live' ? 'rgba(34,197,94,0.2)' : 'rgba(234,179,8,0.2)',
        color: source === 'live' ? '#22c55e' : '#eab308',
        border: `1px solid ${source === 'live' ? '#22c55e' : '#eab308'}`,
        borderRadius: 6,
      }}
    >
      {source === 'live' ? 'LIVE' : 'MOCK'}
    </span>
  );
}
