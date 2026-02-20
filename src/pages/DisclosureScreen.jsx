import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import './Screens.css';

export default function DisclosureScreen() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const handleProceed = () => {
    navigate('/payment');
  };

  return (
    <div className="screen disclosure-screen">
      <div className="content-card">
        <h1 className="screen-title">{t('depositTitle')}</h1>
        <p className="screen-description">{t('depositDescription')}</p>
        <button
          className="btn btn-primary btn-large"
          onClick={handleProceed}
        >
          {t('proceedButton')}
        </button>
      </div>
    </div>
  );
}
