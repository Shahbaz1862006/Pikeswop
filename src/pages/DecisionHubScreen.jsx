import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import './Screens.css';

export default function DecisionHubScreen() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [selectedPath, setSelectedPath] = useState(null);

  const handleSendToMerchant = () => {
    setSelectedPath('merchant');
  };

  const handleWithdrawToWallet = () => {
    setSelectedPath('withdraw');
  };

  const handleGoToMerchant = () => {
    navigate('/');
  };

  const handleCreateAccount = () => {
    window.open('https://pikeswop.com/signup?flow=kyc', '_blank');
  };

  // Inline confirmation - Path A
  if (selectedPath === 'merchant') {
    return (
      <div className="screen decision-screen">
        <div className="content-card confirmation-card confirmation-success-card">
          <div className="confirmation-success">
            <h2 className="confirmation-title">🚀 {t('transferComplete')}</h2>
            <p className="confirmation-message">{t('transferMessage')}</p>
          </div>
          <button
            className="btn btn-primary btn-large"
            onClick={handleGoToMerchant}
          >
            {t('goToMerchant')}
          </button>
        </div>
      </div>
    );
  }

  // Inline confirmation - Path B
  if (selectedPath === 'withdraw') {
    return (
      <div className="screen decision-screen">
        <div className="content-card confirmation-card confirmation-warning-card">
          <div className="confirmation-warning-content">
            <h2 className="confirmation-title">⚠️ {t('verificationRequired')}</h2>
            <p className="confirmation-message">{t('verificationMessage')}</p>
          </div>
          <button
            className="btn btn-withdraw btn-large"
            onClick={handleCreateAccount}
          >
            {t('createAccount')}
          </button>
        </div>
      </div>
    );
  }

  // Decision Hub - choice screen
  return (
    <div className="screen decision-screen">
      <div className="content-card">
        <div className="success-notification">
          <h2 className="success-title">✅ {t('successTitle')}</h2>
          <p className="success-message">{t('successMessage')}</p>
        </div>

        <div className="options-grid">
          <div className="option-card option-a">
            <span className="recommended-badge">{t('recommended')}</span>
            <h3>{t('optionA')}</h3>
            <p className="option-subtext">{t('optionASubtext')}</p>
            <button
              className="btn btn-primary btn-large"
              onClick={handleSendToMerchant}
            >
              {t('confirmMerchant')}
            </button>
          </div>

          <div className="option-card option-b">
            <h3>{t('optionB')}</h3>
            <p className="option-subtext">{t('optionBSubtext')}</p>
            <button
              className="btn btn-withdraw btn-large"
              onClick={handleWithdrawToWallet}
            >
              {t('withdrawWallet')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
