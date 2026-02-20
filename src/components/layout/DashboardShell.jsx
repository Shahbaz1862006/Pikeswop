import { Link } from 'react-router-dom';

const SIDEBAR_ITEMS = [
  { id: 'bridge', label: 'Bridge', path: '/bridge/intro', icon: '↔' },
  { id: 'buy', label: 'Buy', path: 'https://app.pikeswop.com', icon: '↓', external: true },
  { id: 'sell', label: 'Sell', path: 'https://app.pikeswop.com', icon: '↑', external: true },
];

export default function DashboardShell({ children, activeId = 'bridge', sessionId }) {
  const basePath = sessionId ? `/bridge/${sessionId}` : '/bridge/intro';

  return (
    <div className="min-h-screen flex bg-pike-navy">
      {/* Left Sidebar - Pikeswop style */}
      <aside className="w-52 flex-shrink-0 border-r border-pike-navy-border bg-pike-navy-light">
        <div className="p-4 border-b border-pike-navy-border">
          <a
            href="https://pikeswop.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-base font-bold text-pike-green tracking-tight"
          >
            Pikeswop
          </a>
        </div>
        <nav className="p-2">
          {SIDEBAR_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            const path = item.id === 'bridge' ? basePath : item.path;
            const content = (
              <span
                className={`
                  flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors
                  ${isActive
                    ? 'bg-pike-green/20 text-pike-green'
                    : 'text-pike-muted hover:text-pike-text hover:bg-pike-navy-border/50'
                  }
                `}
              >
                <span className="text-xs opacity-80">{item.icon}</span>
                {item.label}
              </span>
            );
            return item.external ? (
              <a key={item.id} href={path} target="_blank" rel="noopener noreferrer" className="block">
                {content}
              </a>
            ) : (
              <Link key={item.id} to={path}>
                {content}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto min-h-screen">
        {children}
      </main>
    </div>
  );
}
