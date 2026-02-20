import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import AppShell from '../../components/pikeswop/AppShell';
import PrimaryButton from '../../components/pikeswop/PrimaryButton';
import { getSession } from '../../api/bridgeApi';
import { bridgeLog } from '../../lib/bridgeLog';
import { isAllowedRedirectUrl } from '../../data/config.js';

export default function BridgeSuccessPage() {
  const { sessionId } = useParams();
  const navigate = useNavigate();

  const { data: session, isLoading, isError } = useQuery({
    queryKey: ['bridge-session', sessionId],
    queryFn: () => getSession(sessionId),
    enabled: !!sessionId,
    retry: false,
  });

  const handleGoToMerchant = () => {
    const baseUrl = session?.merchantReturnUrl || '/';
    if (!isAllowedRedirectUrl(baseUrl)) {
      bridgeLog('goToMerchant blocked - invalid redirect URL', { baseUrl });
      window.location.href = window.location.origin + '/';
      return;
    }
    try {
      const urlObj = new URL(baseUrl, window.location.origin);
      urlObj.searchParams.set('bridgeSessionId', sessionId);
      urlObj.searchParams.set('status', 'success');
      urlObj.searchParams.set('credited', 'true');
      bridgeLog('goToMerchant', { url: urlObj.toString() });
      window.location.href = urlObj.toString();
    } catch {
      const params = new URLSearchParams({ bridgeSessionId: sessionId, status: 'success', credited: 'true' });
      const separator = baseUrl.includes('?') ? '&' : '?';
      window.location.href = `${baseUrl}${separator}${params.toString()}`;
    }
  };

  if (!sessionId) {
    bridgeLog('success route - missing sessionId');
    navigate('/bridge/disclosure', { replace: true });
    return null;
  }

  if (isError) {
    bridgeLog('success route - session fetch failed');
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

  if (session.status !== 'COMPLETED_MERCHANT') {
    bridgeLog('success route - invalid state', { status: session?.status });
    if (session.status === 'VERIFIED') {
      navigate(`/bridge/${sessionId}/decision`, { replace: true });
    } else {
      navigate(`/bridge/${sessionId}/pay`, { replace: true });
    }
    return null;
  }

  return (
    <AppShell>
      <div className="max-w-md">
        <div
          className="p-5 rounded-md border text-center"
          style={{ background: '#2F3850', borderColor: 'rgba(255,255,255,0.06)', borderRadius: 6 }}
        >
          <h2 className="text-base font-semibold mb-2" style={{ color: '#88BF40' }}>🚀 Transfer Complete!</h2>
          <p className="text-sm mb-5" style={{ color: '#AAB3C5' }}>
            Your funds have been successfully sent to the merchant. Your trading balance will
            update momentarily.
          </p>
          <PrimaryButton onClick={handleGoToMerchant} className="w-full">
            Go to Merchant Cabinet
          </PrimaryButton>
        </div>
      </div>
    </AppShell>
  );
}
