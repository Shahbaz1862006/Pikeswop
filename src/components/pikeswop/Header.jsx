import { ChevronDown, Bell, Sun } from 'lucide-react';

export default function Header() {
  return (
    <header
      className="flex items-center justify-between shrink-0"
      style={{
        height: 64,
        padding: '0 24px',
        background: '#2E374C',
        borderRadius: 6,
        boxShadow: '0 2px 12px rgba(0,0,0,0.15)',
      }}
    >
      <button className="p-2 rounded-md hover:opacity-90 transition-opacity" aria-label="Theme">
        <Sun size={20} strokeWidth={1.75} style={{ color: '#88BF40' }} />
      </button>

      <div className="flex items-center" style={{ gap: 18 }}>
        <button
          className="flex items-center gap-1 px-2 py-1.5 rounded-md hover:bg-white/5 transition-colors"
          style={{ color: '#E6ECF5', fontSize: 14 }}
        >
          <span>EN</span>
          <ChevronDown size={12} strokeWidth={2} />
        </button>

        <button
          className="p-2 rounded-md hover:bg-white/5 transition-colors"
          style={{ color: '#AAB3C5' }}
          aria-label="Notifications"
        >
          <Bell size={18} strokeWidth={1.75} />
        </button>

        <div className="relative">
          <div
            className="rounded-full flex items-center justify-center overflow-hidden"
            style={{
              width: 36,
              height: 36,
              background: '#3B465C',
              color: '#E6ECF5',
              fontSize: 14,
              fontWeight: 600,
            }}
          >
            S
          </div>
          <span
            className="absolute rounded-full border-2"
            style={{
              width: 10,
              height: 10,
              background: '#88BF40',
              borderColor: '#2E374C',
              bottom: -2,
              right: -2,
            }}
          />
        </div>
      </div>
    </header>
  );
}
