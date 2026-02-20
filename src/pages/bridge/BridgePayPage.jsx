import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import AppShell from '../../components/pikeswop/AppShell';
import PrimaryButton from '../../components/pikeswop/PrimaryButton';
import CountdownBadge from '../../components/ui/CountdownBadge';
import { getSession, verifyReference, refreshSession } from '../../api/bridgeApi';
import { VERIFY_ERROR_CODES } from '../../api/bridgeTypes';
import { useToast } from '../../context/ToastContext';
import { useSupport } from '../../context/SupportContext';
import { trackBridgeEvent } from '../../lib/analytics';
import { bridgeLog } from '../../lib/bridgeLog';

const ERROR_MESSAGES = {
  [VERIFY_ERROR_CODES.INVALID_REFERENCE]:
    'Invalid Reference Number. Please check your banking receipt and try again.',
  [VERIFY_ERROR_CODES.NOT_FOUND]:
    "We couldn't find a matching transaction. Please verify the ID or contact support if the issue persists.",
  [VERIFY_ERROR_CODES.EXPIRED_SESSION]: 'Session expired. Please refresh.',
  [VERIFY_ERROR_CODES.TOO_MANY_ATTEMPTS]: 'Too many attempts. Please wait a minute and try again.',
  [VERIFY_ERROR_CODES.NETWORK_ERROR]: 'Network error. Please try again.',
  SESSION_NOT_FOUND: 'Session not found. Please start over.',
};

export default function BridgePayPage() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const { openSupport } = useSupport();

  const [referenceId, setReferenceId] = useState('');
  const [error, setError] = useState('');
  const [sessionExpired, setSessionExpired] = useState(false);
  const [cooldownUntil, setCooldownUntil] = useState(0);
  const [cooldownRemaining, setCooldownRemaining] = useState(0);

  const { data: session, isLoading, isError } = useQuery({
    queryKey: ['bridge-session', sessionId],
    queryFn: () => getSession(sessionId),
    enabled: !!sessionId,
    retry: false,
  });

  const refreshMutation = useMutation({
    mutationFn: () => refreshSession(sessionId),
    onSuccess: () => {
      bridgeLog('session refresh success');
      trackBridgeEvent('bridge_session_refresh');
      queryClient.invalidateQueries({ queryKey: ['bridge-session', sessionId] });
      setSessionExpired(false);
    },
  });

  const verifyMutation = useMutation({
    mutationFn: (refId) => verifyReference(sessionId, refId),
    onSuccess: () => {
      bridgeLog('verify success', { sessionId });
      trackBridgeEvent('bridge_verify_success');
      showToast('success', 'Verified');
      queryClient.invalidateQueries({ queryKey: ['bridge-session', sessionId] });
      navigate(`/bridge/${sessionId}/decision`, { replace: true });
    },
    onError: (err) => {
      bridgeLog('verify fail', { code: err?.code });
      if (err?.code === VERIFY_ERROR_CODES.TOO_MANY_ATTEMPTS) {
        setCooldownUntil(Date.now() + 60_000);
      }
      if (err?.code === VERIFY_ERROR_CODES.INVALID_REFERENCE) {
        trackBridgeEvent('bridge_verify_fail_invalid');
      } else if (err?.code === VERIFY_ERROR_CODES.NOT_FOUND) {
        trackBridgeEvent('bridge_verify_fail_not_found');
      } else {
        trackBridgeEvent('bridge_verify_fail', { code: err?.code });
      }
      setError(ERROR_MESSAGES[err?.code] || err?.message || 'Verification failed.');
    },
  });

  useEffect(() => {
    if (sessionId) bridgeLog('pay route enter', { sessionId });
    trackBridgeEvent('bridge_pay_view', { sessionId });
    trackBridgeEvent('bridge_payment_view', { sessionId });
  }, [sessionId]);

  useEffect(() => {
    if (cooldownUntil <= Date.now()) return;
    const update = () => {
      const rem = Math.ceil((cooldownUntil - Date.now()) / 1000);
      setCooldownRemaining(Math.max(0, rem));
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [cooldownUntil]);

  if (!sessionId) {
    bridgeLog('pay route - missing sessionId');
    navigate('/bridge/disclosure', { replace: true });
    return null;
  }

  if (isError) {
    bridgeLog('pay route - session fetch failed');
    return (
      <AppShell>
        <div className="max-w-md">
          <div
            className="p-5 rounded-md border"
            style={{
              background: 'rgba(245,91,91,0.08)',
              borderColor: 'rgba(245,91,91,0.3)',
              borderRadius: 6,
            }}
          >
            <h2 className="text-base font-semibold mb-2" style={{ color: '#F05B5B' }}>
              Session Not Found
            </h2>
            <p className="text-sm mb-4" style={{ color: '#AAB3C5' }}>
              This session may have expired or the link is invalid. Please start a new deposit.
            </p>
            <Link
              to="/bridge/disclosure"
              className="block w-full text-center font-semibold text-sm rounded-md py-2.5 transition-all"
              style={{ background: '#88BF40', color: '#fff' }}
            >
              Restart Session
            </Link>
          </div>
        </div>
      </AppShell>
    );
  }

  if (isLoading || !session) {
    return (
      <AppShell>
        <div className="flex justify-center py-8" style={{ color: '#AAB3C5' }}>Loading...</div>
      </AppShell>
    );
  }

  if (session.status === 'VERIFIED' || session.status === 'COMPLETED_MERCHANT') {
    bridgeLog('pay route - already verified', { status: session.status });
    navigate(`/bridge/${sessionId}/decision`, { replace: true });
    return null;
  }

  const rules = session?.rules || { refIdMinLen: 12, refIdMaxLen: 12, digitsOnly: true };
  const maxLen = rules.refIdMaxLen || 12;
  const minLen = rules.refIdMinLen || 12;
  const trimmed = rules.digitsOnly
    ? referenceId.replace(/\D/g, '').slice(0, maxLen)
    : referenceId.replace(/[^a-zA-Z0-9]/g, '').slice(0, maxLen);
  const isValidLen = trimmed.length >= minLen && trimmed.length <= maxLen;
  const inCooldown = cooldownUntil > Date.now();
  const canVerify = trimmed.length >= minLen && trimmed.length <= maxLen && !verifyMutation.isPending && !sessionExpired && !inCooldown;

  const handleRefInput = () => {
    trackBridgeEvent('bridge_ref_input');
  };

  const handleInputChange = (e) => {
    let v = e.target.value;
    if (rules.digitsOnly) {
      v = v.replace(/\D/g, '');
    } else {
      v = v.replace(/[^a-zA-Z0-9]/g, '');
    }
    if (rules.refIdMaxLen) v = v.slice(0, rules.refIdMaxLen);
    setReferenceId(v);
    setError('');
  };

  const handleVerify = () => {
    if (!canVerify) return;
    trackBridgeEvent('bridge_verify_click');
    verifyMutation.mutate(trimmed);
  };

  const handleCountdownExpired = () => {
    setSessionExpired(true);
    trackBridgeEvent('bridge_session_expired');
  };

  const pi = session.paymentInstructions || {};
  const expiresAt = session.quote?.expiresAt;

  return (
    <AppShell>
      <div className="max-w-md">
        <div className="flex items-center justify-between mb-3">
          <h1 className="text-base font-semibold" style={{ color: '#E6EAF2' }}>Payment & Verification</h1>
          {expiresAt && (
            <CountdownBadge expiresAt={expiresAt} onExpired={handleCountdownExpired} />
          )}
        </div>

        <div
          className="p-3 rounded-md border mb-2"
          style={{ background: 'rgba(136,191,64,0.06)', borderColor: 'rgba(136,191,64,0.2)', borderRadius: 6 }}
        >
          <p className="text-xs" style={{ color: '#AAB3C5' }}>
            Do not rely on screenshots. Verify payment in your bank app.
          </p>
          <p className="text-xs mt-1" style={{ color: '#AAB3C5' }}>
            Funds will be held in a temporary vault until verification completes.
          </p>
        </div>

        <div
          className="p-4 rounded-md border mb-3"
          style={{ background: '#2F3850', borderColor: 'rgba(255,255,255,0.06)', borderRadius: 6 }}
        >
          <div className="divide-y" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
            <div className="py-2 flex justify-between">
              <span className="text-xs" style={{ color: '#AAB3C5' }}>UPI ID</span>
              <span className="text-sm font-medium" style={{ color: '#E6EAF2' }}>{pi.upiId || 'pikeswop@upi'}</span>
            </div>
            {(pi.bank || pi.bankDetails) && (
              <div className="py-2 flex justify-between">
                <span className="text-xs" style={{ color: '#AAB3C5' }}>Bank</span>
                <span className="text-sm" style={{ color: '#E6EAF2' }}>
                  {(pi.bank || pi.bankDetails).accountName} • {(pi.bank || pi.bankDetails).accountNumber}
                </span>
              </div>
            )}
          </div>
        </div>

        <div
          className="p-4 rounded-md border"
          style={{ background: '#2F3850', borderColor: 'rgba(255,255,255,0.06)', borderRadius: 6 }}
        >
          <p className="text-xs mb-3" style={{ color: '#AAB3C5' }}>
            Please complete your payment using the provided UPI ID or Bank Details. After completing
            the transfer in your banking app, you must enter your Reference ID (UTR or Transaction
            Number) below to verify your purchase and unlock your credits.
          </p>
          <label className="block text-xs font-medium mb-1" style={{ color: '#AAB3C5' }}>Reference ID (UTR or Transaction Number)</label>
          <input
            type="text"
            inputMode="numeric"
            value={referenceId}
            onChange={handleInputChange}
            onFocus={handleRefInput}
            placeholder="Enter 12-digit Reference Number"
            disabled={verifyMutation.isPending}
            className="w-full px-3 py-2.5 text-sm rounded-md border outline-none mb-1"
            style={{
              background: '#26304A',
              borderColor: 'rgba(255,255,255,0.06)',
              color: '#E6EAF2',
            }}
          />
          {inCooldown && (
            <p className="text-xs mb-2" style={{ color: '#fbbf24' }}>
              Too many attempts. Please wait {cooldownRemaining}s before trying again.
            </p>
          )}
          {error && (
            <div className="mb-2">
              <p className="text-xs" style={{ color: '#F05B5B' }}>❌ {error}</p>
              {error.includes("couldn't find") && (
                <button
                  type="button"
                  onClick={openSupport}
                  className="text-xs mt-1 underline"
                  style={{ color: '#88BF40' }}
                >
                  Contact Support
                </button>
              )}
            </div>
          )}
          <div className="mt-3">
            <PrimaryButton
              type="button"
              onClick={handleVerify}
              disabled={!canVerify}
              className="w-full"
            >
              {verifyMutation.isPending ? 'Verifying...' : 'Verify Payment'}
            </PrimaryButton>
          </div>
          {sessionExpired && (
            <div className="mt-3 p-3 rounded-md" style={{ background: 'rgba(245,158,11,0.1)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: 6 }}>
              <p className="text-xs mb-2" style={{ color: '#fbbf24' }}>
                Session Timeout: If you stay on the payment page too long, refresh the session to ensure exchange rate remains accurate.
              </p>
              <PrimaryButton type="button" onClick={() => refreshMutation.mutate()} disabled={refreshMutation.isPending}>
                {refreshMutation.isPending ? 'Refreshing...' : 'Refresh Session'}
              </PrimaryButton>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
