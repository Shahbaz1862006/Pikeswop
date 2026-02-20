import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import AppShell from '../../components/pikeswop/AppShell';
import { getSession } from '../../api/bridgeApi';
import { bridgeLog } from '../../lib/bridgeLog';
import { useAuth } from '../../context/AuthContext';

export default function BridgeKycPage() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();

  const { data: session, isLoading, isError } = useQuery({
    queryKey: ['bridge-session', sessionId],
    queryFn: () => getSession(sessionId),
    enabled: !!sessionId,
    retry: false,
  });

  const handleCreateAccount = () => {
    const returnPath = `${window.location.origin}/bridge/${sessionId}/decision`;
    bridgeLog('createAccount click', { returnPath });
    window.open(
      `https://pikeswop.com/signup?return=${encodeURIComponent(returnPath)}&flow=kyc`,
      '_blank'
    );
  };

  if (!sessionId) {
    bridgeLog('kyc route - missing sessionId');
    navigate('/bridge/disclosure', { replace: true });
    return null;
  }

  if (isError) {
    bridgeLog('kyc route - session fetch failed');
    navigate('/bridge/disclosure', { replace: true });
    return null;
  }

  if (isLoading || !session) {
    return (
      <AppShell>
        <div className="flex justify-center py-8" style={{ color: '#AAB3C5' }}>Loading...</div>
      </AppShell>
    );
  }

  if (session.status !== 'VERIFIED' && session.status !== 'WITHDRAW_SELECTED') {
    bridgeLog('kyc route - invalid status', { status: session.status });
    navigate(`/bridge/${sessionId}/pay`, { replace: true });
    return null;
  }

  if (!isLoggedIn) {
    const returnPath = `${window.location.pathname}${window.location.search}`;
    const returnUrl = encodeURIComponent(returnPath);
    navigate(`/auth/login?return=${returnUrl}`, { replace: true });
    return null;
  }

  return (
    <AppShell>
      <div className="max-w-md">
        <div
          className="p-5 rounded-md border"
          style={{
            background: 'rgba(245,158,11,0.05)',
            borderColor: 'rgba(245,158,11,0.2)',
            borderRadius: 6,
          }}
        >
          <h2 className="text-base font-semibold mb-2" style={{ color: '#fbbf24' }}>
            ⚠️ Identity Verification Required
          </h2>
          <p className="text-sm mb-5" style={{ color: '#AAB3C5' }}>
            To withdraw funds to an external wallet, you must first create a Pikeswop account and
            complete a 2-minute KYC verification. Standard blockchain network fees will be
            deducted from your total.
          </p>
          <button
            type="button"
            onClick={handleCreateAccount}
            className="w-full font-semibold text-sm rounded-md py-2.5 transition-all"
            style={{ background: '#F05B5B', color: '#E6EAF2' }}
          >
            Create & Verify Pikeswop Account
          </button>
        </div>
      </div>
    </AppShell>
  );
}
