import { useEffect } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useNavigate, useSearchParams } from 'react-router-dom';
import AppShell from '../../components/pikeswop/AppShell';
import PrimaryButton from '../../components/pikeswop/PrimaryButton';
import { createSession } from '../../api/bridgeApi';
import { trackBridgeEvent } from '../../lib/analytics';
import { useToast } from '../../context/ToastContext';
import { bridgeLog } from '../../lib/bridgeLog';

export default function BridgeDisclosurePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { showToast } = useToast();

  const merchantId = searchParams.get('merchantId');
  const amountFiatParam = searchParams.get('amountFiat') || searchParams.get('amount');
  const fiatCurrency = searchParams.get('fiatCurrency') || searchParams.get('currency') || 'INR';
  const returnUrl = searchParams.get('returnUrl');

  const hasRequiredMerchantParams = Boolean(merchantId && amountFiatParam && returnUrl);
  const hasPartialMerchantParams = Boolean(merchantId || amountFiatParam || returnUrl);
  const missingParams = hasPartialMerchantParams && !hasRequiredMerchantParams;

  const parseAmount = (val) => {
    if (val == null || val === '') return null;
    const cleaned = String(val).replace(/,/g, '');
    const num = parseFloat(cleaned);
    return Number.isFinite(num) ? num : null;
  };

  const parsedAmount = parseAmount(amountFiatParam);
  const amountFiat = parsedAmount ?? 10000;

  const createMutation = useMutation({
    mutationFn: () =>
      createSession({
        merchantId: merchantId || 'demo',
        amountFiat,
        fiatCurrency,
        returnUrl: returnUrl || `${window.location.origin}/`,
        merchantReturnUrl: returnUrl || `${window.location.origin}/`,
      }),
    onSuccess: (data) => {
      bridgeLog('createSession success', { sessionId: data?.sessionId });
      trackBridgeEvent('bridge_proceed_click', { sessionId: data.sessionId });
      trackBridgeEvent('bridge_session_created', { sessionId: data.sessionId });
      navigate(`/bridge/${data.sessionId}/pay`, { replace: true });
    },
    onError: (err) => {
      bridgeLog('createSession fail', { error: err });
      showToast('error', 'Could not start session. Try again.');
    },
  });

  useEffect(() => {
    trackBridgeEvent('bridge_disclosure_view');
  }, []);

  const handleProceed = (e) => {
    if (e?.preventDefault) e.preventDefault();
    bridgeLog('onProceedClick');
    if (createMutation.isPending) return;
    createMutation.mutate();
  };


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
          {missingParams && (
            <p className="text-xs mb-3" style={{ color: '#F05B5B' }}>
              Missing merchant details.
            </p>
          )}
          {createMutation.isError && (
            <p className="text-xs mb-3" style={{ color: '#F05B5B' }}>
              {createMutation.error?.message || 'Could not start session. Please try again.'}
            </p>
          )}
          <PrimaryButton
            type="button"
            onClick={handleProceed}
            disabled={createMutation.isPending || missingParams}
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
