import { useLocation } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getSession } from '../../api/bridgeApi';

export default function BridgeFlowDebug() {
  const { pathname } = useLocation();
  const match = pathname.match(/^\/bridge\/([^/]+)/);
  const sessionId = match?.[1];
  const isBridgeSession = sessionId && sessionId !== 'intro';

  const { data: session } = useQuery({
    queryKey: ['bridge-session', sessionId],
    queryFn: () => getSession(sessionId),
    enabled: !!isBridgeSession && import.meta.env.DEV,
    retry: false,
  });

  if (!import.meta.env.DEV || !isBridgeSession) return null;

  return (
    <div
      className="fixed top-20 right-6 z-50 px-2 py-1 rounded text-[10px] font-mono"
      style={{
        background: 'rgba(0,0,0,0.6)',
        color: '#88BF40',
        border: '1px solid rgba(136,191,64,0.3)',
      }}
    >
      <div>sessionId: {sessionId.slice(0, 12)}...</div>
      <div>status: {session?.status ?? '-'}</div>
    </div>
  );
}
