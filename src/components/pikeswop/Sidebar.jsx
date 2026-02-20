import { Link, useLocation } from 'react-router-dom';
import {
  BarChart3,
  Wallet,
  User,
  ChevronRight,
  Headphones,
  Coins,
  Zap,
} from 'lucide-react';
import { useSupport } from '../../context/SupportContext';
import { isBridgeEnabled } from '../../config/featureFlags';
import { Twitter, Facebook, Instagram, Linkedin } from 'lucide-react';

const SIDEBAR_WIDTH = 260;

const NAV_ITEMS = [
  ...(isBridgeEnabled() ? [{ id: 'bridge', label: 'Bridge', icon: Zap, path: '/bridge/disclosure' }] : []),
  { id: 'wallet', label: 'Wallet', icon: Wallet, path: '/p2p/wallet' },
  { id: 'account', label: 'Account', icon: User, hasChevron: true, path: '/p2p/account' },
];

const SOCIAL_ICONS = [
  { Icon: Twitter },
  { Icon: Facebook },
  { Icon: Instagram },
  { Icon: Coins }, // Reddit placeholder
  { Icon: Linkedin },
];

export default function Sidebar() {
  const location = useLocation();
  const { openSupport } = useSupport();
  const isBridge = location.pathname.startsWith('/bridge');

  return (
    <>
      <aside
        className="fixed left-0 top-0 h-full flex flex-col z-40"
        style={{
          width: SIDEBAR_WIDTH,
          background: '#272b38',
          boxShadow: 'inset -2px 0 8px rgba(0,0,0,0.15)',
        }}
      >
        {/* Header: Logo + indicator icon */}
        <div
          className="flex items-center justify-between shrink-0"
          style={{
            paddingTop: 24,
            paddingLeft: 24,
            paddingRight: 24,
            paddingBottom: 20,
          }}
        >
          <Link
            to="/"
            className="block w-fit transition-transform hover:scale-[1.02]"
            style={{ cursor: 'pointer', marginTop: -50 }}
          >
            <img
              src="/pikeswop-logo.png"
              alt="PIKESWOP"
              className="sidebar-logo-img max-w-full"
            />
          </Link>
          <div
            className="w-8 h-8 rounded-full shrink-0"
            style={{ background: 'rgba(255,255,255,0.08)' }}
          />
        </div>

        {/* P2P Search bar */}
        <Link
          to="/"
          className="flex items-center mx-4 mb-4 transition-opacity hover:opacity-90"
          style={{
            height: 44,
            paddingLeft: 14,
            paddingRight: 14,
            background: '#ffffff',
            borderRadius: 6,
          }}
        >
          <BarChart3 size={18} strokeWidth={1.75} style={{ color: '#6b7280', marginRight: 10 }} />
          <span className="flex-1 text-left" style={{ color: '#9ca3af', fontSize: 14 }}>P2P</span>
          <ChevronRight size={18} strokeWidth={2} style={{ color: '#9ca3af' }} />
        </Link>

        {/* Nav: Wallet, Account */}
        <nav className="flex-1" style={{ paddingLeft: 10, paddingRight: 10 }}>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = (item.id === 'bridge' && isBridge) || (item.id !== 'bridge' && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.id}
                to={item.path}
                className="flex items-center justify-between mb-1 transition-colors group"
                style={{
                  height: 48,
                  paddingLeft: 22,
                  paddingRight: 14,
                  borderRadius: 6,
                  background: isActive ? '#33405A' : 'transparent',
                  color: isActive ? '#E6ECF5' : '#C4CBD8',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#33405A';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                <div className="flex items-center" style={{ gap: 14 }}>
                  <Icon size={18} strokeWidth={1.75} className="shrink-0" />
                  <span style={{ fontSize: 14, fontWeight: 500 }}>{item.label}</span>
                </div>
                {item.hasChevron && (
                  <ChevronRight size={14} strokeWidth={2} />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-5 pt-0 pb-24">
          <p style={{ color: '#8E97A8', fontSize: 12, marginBottom: 12 }}>
            Copyright © 2024 Pikeswop
          </p>
          <div className="flex gap-3" style={{ color: '#8E97A8' }}>
            {SOCIAL_ICONS.map(({ Icon }, i) => (
              <a key={i} href="#" className="hover:opacity-80 transition-opacity">
                <Icon size={16} strokeWidth={1.75} />
              </a>
            ))}
          </div>
        </div>
      </aside>

      {/* Support FAB - bottom-left, 56px */}
      <button
        type="button"
        onClick={openSupport}
        className="fixed bottom-6 left-6 z-50 rounded-full flex items-center justify-center hover:opacity-90 transition-opacity"
        style={{
          width: 56,
          height: 56,
          background: '#88BF40',
          boxShadow: '0 4px 16px rgba(136,191,64,0.35)',
          borderRadius: '50%',
        }}
        aria-label="Support"
      >
        <Headphones size={24} strokeWidth={2} style={{ color: 'white' }} />
      </button>
    </>
  );
}
