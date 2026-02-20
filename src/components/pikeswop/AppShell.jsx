import Sidebar from './Sidebar';
import Header from './Header';
import BridgeFlowDebug from '../bridge/BridgeFlowDebug';
import { Brain } from 'lucide-react';

export default function AppShell({ children }) {
  return (
    <div
      className="flex min-h-screen"
      style={{
        background: '#1F2638',
        boxShadow: 'inset 0 0 100px rgba(0,0,0,0.2)',
      }}
    >
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0" style={{ marginLeft: 260 }}>
        {/* Header - margin 24px */}
        <div style={{ margin: 24, marginBottom: 0 }}>
          <Header />
        </div>

        {/* Main content card - margin 24px, padding 28px */}
        <div
          className="flex-1 flex flex-col"
          style={{
            margin: 24,
            marginTop: 24,
            padding: 28,
            background: '#2F3951',
            borderRadius: 6,
            border: '1px solid rgba(255,255,255,0.04)',
            boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
          }}
        >
          {children}
        </div>
      </div>

      <BridgeFlowDebug />

      {/* Floating AI Bubble - bottom right, 56px, white */}
      <button
        className="fixed bottom-6 right-6 z-50 rounded-full flex items-center justify-center hover:opacity-90 transition-opacity"
        style={{
          width: 56,
          height: 56,
          background: 'white',
          boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
        }}
        aria-label="AI Assistant"
      >
        <Brain size={24} strokeWidth={1.75} style={{ color: '#88BF40' }} />
      </button>
    </div>
  );
}
