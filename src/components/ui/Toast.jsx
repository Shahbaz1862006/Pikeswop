import { useEffect } from 'react';

export default function Toast({ type = 'success', message, onClose, duration = 4000 }) {
  useEffect(() => {
    const t = setTimeout(onClose, duration);
    return () => clearTimeout(t);
  }, [onClose, duration]);

  const isSuccess = type === 'success';
  return (
    <div
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-4 py-3 rounded-md shadow-lg"
      style={{
        background: isSuccess ? 'rgba(136,191,64,0.95)' : 'rgba(240,91,91,0.95)',
        color: '#E6EAF2',
      }}
    >
      {isSuccess ? <span className="text-lg">✅</span> : <span className="text-lg">❌</span>}
      <span className="text-sm font-medium">{message}</span>
    </div>
  );
}
