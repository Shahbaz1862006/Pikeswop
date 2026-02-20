import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import './Screens.css';

const VALID_REFERENCE_LENGTH = 12;
const SESSION_TIMEOUT_MS = 5 * 60 * 1000; // 5 minutes
const WARNING_BEFORE_MS = 30 * 1000; // Show warning 30 seconds before expiry

export default function PaymentVerificationScreen() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const [referenceId, setReferenceId] = useState('');
  const [error, setError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationError, setVerificationError] = useState('');
  const [showTimeoutWarning, setShowTimeoutWarning] = useState(false);
  const [lastActivity, setLastActivity] = useState(Date.now());

  const isValidFormat = referenceId.length === VALID_REFERENCE_LENGTH && /^\d+$/.test(referenceId);
  const isButtonDisabled = !referenceId.trim() || isVerifying;

  const refreshSession = useCallback(() => {
    setLastActivity(Date.now());
    setShowTimeoutWarning(false);
  }, []);

  const updateActivity = useCallback(() => {
    setLastActivity(Date.now());
    setShowTimeoutWarning(false);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const elapsed = Date.now() - lastActivity;
      if (elapsed >= SESSION_TIMEOUT_MS - WARNING_BEFORE_MS) {
        setShowTimeoutWarning(true);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [lastActivity]);

  const handleInputChange = (e) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, VALID_REFERENCE_LENGTH);
    setReferenceId(value);
    setError('');
    setVerificationError('');
    updateActivity();
  };

  const handleVerify = async () => {
    if (!referenceId.trim()) {
      setError(t('enterValidReference'));
      return;
    }

    if (!isValidFormat) {
      setError(t('invalidReference'));
      return;
    }

    setIsVerifying(true);
    setError('');
    setVerificationError('');
    updateActivity();

    // Simulate API verification - in production, call Pikeswop API
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Simulate: 123456789012 is valid for demo, others fail
    const isValidTransaction = referenceId === '123456789012';

    setIsVerifying(false);

    if (isValidTransaction) {
      navigate('/decision');
    } else {
      setVerificationError(t('noMatchingTransaction'));
    }
  };

  return (
    <div className="screen payment-screen">
      <div className="content-card">
        <div className="payment-details-box">
          <p className="payment-details-label">UPI ID</p>
          <p className="payment-details-value">pikeswop@upi</p>
          <p className="payment-details-label">Bank Transfer</p>
          <p className="payment-details-value">Pikeswop Pvt Ltd • A/C: ****1234 • IFSC: HDFC0001234</p>
        </div>
        <p className="instruction-text">{t('paymentInstruction')}</p>

        <div className="input-group">
          <label htmlFor="reference-id">{t('referencePlaceholder')}</label>
          <input
            id="reference-id"
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={VALID_REFERENCE_LENGTH}
            value={referenceId}
            onChange={handleInputChange}
            placeholder={t('referencePlaceholder')}
            className={`input-field ${error || verificationError ? 'input-error' : ''}`}
            disabled={isVerifying}
            title="Enter the 12-digit UTR or transaction number from your banking receipt"
          />
          {(error || verificationError) && (
            <span className="error-message">
              ❌ {error || verificationError}
            </span>
          )}
        </div>

        <button
          className={`btn ${referenceId.trim() ? 'btn-primary' : 'btn-disabled'} btn-large`}
          onClick={handleVerify}
          disabled={isButtonDisabled}
        >
          {isVerifying ? (
            <span className="loading-content">
              <span className="spinner" /> {t('verifying')}
            </span>
          ) : (
            t('verifyButton')
          )}
        </button>

        {isVerifying && (
          <div className="progress-bar-container">
            <div className="progress-bar">
              <div className="progress-bar-fill" />
            </div>
          </div>
        )}

        {showTimeoutWarning && (
          <div className="session-warning">
            <p>⚠️ {t('sessionExpiring')}</p>
            <button className="btn btn-secondary" onClick={refreshSession}>
              {t('refreshSession')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
