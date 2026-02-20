import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import AppShell from '../../components/pikeswop/AppShell';
import PrimaryButton from '../../components/pikeswop/PrimaryButton';
import { getSession, transferToMerchant, selectWithdraw } from '../../api/bridgeApi';
import { trackBridgeEvent } from '../../lib/analytics';
import { bridgeLog } from '../../lib/bridgeLog';

export default function BridgeDecisionPage() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [transferError, setTransferError] = useState('');

  const { data: session, isLoading, isError } = useQuery({
    queryKey: ['bridge-session', sessionId],
    queryFn: () => getSession(sessionId),
    enabled: !!sessionId,
    retry: false,
  });

  const transferMutation = useMutation({
    mutationFn: () => transferToMerchant(sessionId),
    onSuccess: () => {
      bridgeLog('transfer success', { sessionId });
      trackBridgeEvent('bridge_transfer_success');
      queryClient.invalidateQueries({ queryKey: ['bridge-session', sessionId] });
      navigate(`/bridge/${sessionId}/success`, { replace: true });
    },
    onError: (err) => {
      bridgeLog('transfer fail', { error: err });
      trackBridgeEvent('bridge_transfer_fail');
      setTransferError(err?.message || 'Transfer failed. Please try again.');
    },
  });

  useEffect(() => {
    if (sessionId) bridgeLog('decision route enter', { sessionId });
    trackBridgeEvent('bridge_decision_view', { sessionId });
  }, [sessionId]);

  const handleSendToMerchant = () => {
    trackBridgeEvent('bridge_choose_merchant');
    setTransferError('');
    transferMutation.mutate();
  };

  const selectWithdrawMutation = useMutation({
    mutationFn: () => selectWithdraw(sessionId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bridge-session', sessionId] });
      navigate(`/bridge/${sessionId}/kyc`, { replace: false });
    },
    onError: () => {
      navigate(`/bridge/${sessionId}/kyc`, { replace: false });
    },
  });

  const handleWithdrawToWallet = () => {
    trackBridgeEvent('bridge_choose_withdraw');
    selectWithdrawMutation.mutate();
  };

  if (!sessionId) {
    bridgeLog('decision route - missing sessionId');
    navigate('/bridge/disclosure', { replace: true });
    return null;
  }

  if (isError) {
    bridgeLog('decision route - session fetch failed');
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

  if (session.status !== 'VERIFIED' && session.status !== 'COMPLETED_MERCHANT') {
    bridgeLog('decision route - invalid status', { status: session.status });
    navigate(`/bridge/${sessionId}/pay`, { replace: true });
    return null;
  }

  return (
    <AppShell>
      <div className="max-w-lg">
        <div
          className="p-4 rounded-md border mb-3"
          style={{ background: '#2F3850', borderColor: 'rgba(255,255,255,0.06)', borderRadius: 6 }}
        >
          <h2 className="text-base font-semibold mb-1" style={{ color: '#E6EAF2' }}>
            ✅ Crypto Purchased Successfully!
          </h2>
          <p className="text-sm" style={{ color: '#AAB3C5' }}>
            Your fiat payment has been verified. Your digital assets are now available in your
            Pikeswop temporary vault. How would you like to proceed?
          </p>
          <p className="text-xs mt-2" style={{ color: '#8E97A8' }}>
            Withdrawals require KYC and fees. Merchant deposit is instant and fee-free.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-3">
          <div
            className="p-4 rounded-md border relative"
            style={{
              background: 'rgba(136,191,64,0.08)',
              borderColor: 'rgba(136,191,64,0.3)',
              borderRadius: 6,
            }}
          >
            <span
              className="absolute -top-1.5 left-2.5 px-1.5 py-0.5 rounded-md text-[10px] font-semibold"
              style={{ background: '#88BF40', color: '#171E31' }}
            >
              Recommended
            </span>
            <h3 className="text-sm font-semibold mt-3 mb-1" style={{ color: '#E6EAF2' }}>
              Send to Merchant (Recommended)
            </h3>
            <p className="text-xs mb-3" style={{ color: '#AAB3C5' }}>
              Instant credit to your Forex trading account. No additional fees or verification
              required.
            </p>
            <PrimaryButton onClick={handleSendToMerchant} disabled={transferMutation.isPending} className="w-full">
              {transferMutation.isPending ? 'Processing...' : 'Confirm Deposit to Merchant'}
            </PrimaryButton>
            {transferError && <p className="text-xs mt-2" style={{ color: '#F05B5B' }}>{transferError}</p>}
          </div>

          <div
            className="p-4 rounded-md border relative"
            style={{ background: '#2F3850', borderColor: 'rgba(255,255,255,0.06)', borderRadius: 6 }}
          >
            <span
              className="absolute -top-1.5 left-2.5 px-1.5 py-0.5 rounded-md text-[10px] font-semibold"
              style={{ background: 'rgba(245,158,11,0.2)', color: '#fbbf24' }}
            >
              KYC + Fees
            </span>
            <h3 className="text-sm font-semibold mt-3 mb-1" style={{ color: '#AAB3C5' }}>
              Withdraw to Private Wallet
            </h3>
            <p className="text-xs mb-3" style={{ color: '#AAB3C5' }}>
              Requires Pikeswop Account Creation and Full Identity Verification (KYC). Additional
              network and processing fees will apply.
            </p>
            <button
              type="button"
              onClick={handleWithdrawToWallet}
              disabled={selectWithdrawMutation.isPending}
              className="w-full font-semibold text-sm rounded-md py-2.5 transition-all border"
              style={{
                background: 'transparent',
                color: '#AAB3C5',
                borderColor: 'rgba(255,255,255,0.2)',
                borderRadius: 6,
              }}
            >
              Withdraw to External Wallet
            </button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
