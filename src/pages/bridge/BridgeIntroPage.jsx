import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import AppShell from '../../components/pikeswop/AppShell';
import PrimaryButton from '../../components/pikeswop/PrimaryButton';
import { createSession } from '../../api/bridgeApi';
import { trackBridgeEvent } from '../../lib/analytics';
import { useToast } from '../../context/ToastContext';
import { bridgeLog } from '../../lib/bridgeLog';

export default function BridgeIntroPage() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const createMutation = useMutation({
    mutationFn: () => createSession({ merchantReturnUrl: `${window.location.origin}/` }),
    onSuccess: (data) => {
      bridgeLog('createSession success', { sessionId: data?.sessionId });
      trackBridgeEvent('bridge_proceed_to_pikeswop_click', { sessionId: data.sessionId });
      navigate(`/bridge/${data.sessionId}/payment`, { replace: true });
    },
    onError: (err) => {
      bridgeLog('createSession fail', { error: err });
      showToast('error', 'Could not start session. Try again.');
    },
  });

  const handleProceed = (e) => {
    if (e?.preventDefault) e.preventDefault();
    bridgeLog('onProceedClick');
    if (createMutation.isPending) return;
    createMutation.mutate();
  };

  trackBridgeEvent('bridge_disclosure_view');

  return (
    <AppShell>
      <div className="max-w-md">
        <div
          className="p-5 rounded-md border"
          style={{
            background: '#2F3850',
            borderColor: 'rgba(255,255,255,0.06)',
            borderRadius: 6,
          }}
        >
          <h1 className="text-base font-semibold mb-2" style={{ color: '#E6EAF2' }}>
            Deposit Fiat via Crypto Bridge
          </h1>
          <p className="text-sm leading-relaxed mb-5" style={{ color: '#AAB3C5' }}>
            To provide you with a secure and instant funding experience, your UPI/Netbanking deposit
            will be processed via our digital asset partner, Pikeswop. By proceeding, you will use
            your fiat funds to purchase crypto-credits, which will be instantly credited to your
            trading account.
          </p>
          <PrimaryButton
            type="button"
            onClick={handleProceed}
            disabled={createMutation.isPending}
            className="w-full"
          >
            {createMutation.isPending ? 'Processing...' : 'Proceed to Pikeswop'}
          </PrimaryButton>
          <p className="text-xs mt-4 text-center" style={{ color: '#8E97A8' }}>
            Powered by{' '}
            <a
              href="https://pikeswop.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
              style={{ color: '#88BF40' }}
            >
              Pikeswop
            </a>
          </p>
        </div>
      </div>
    </AppShell>
  );
}
