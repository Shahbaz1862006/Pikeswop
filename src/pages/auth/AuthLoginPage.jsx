import { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import AppShell from '../../components/pikeswop/AppShell';
import PrimaryButton from '../../components/pikeswop/PrimaryButton';
import { useAuth } from '../../context/AuthContext';

export default function AuthLoginPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login, isLoggedIn } = useAuth();
  const rawReturn = searchParams.get('return') || '/';
  const returnTo = (rawReturn && rawReturn !== '/') ? decodeURIComponent(rawReturn) : '/';

  useEffect(() => {
    if (isLoggedIn) {
      navigate(returnTo, { replace: true });
    }
  }, [isLoggedIn, returnTo, navigate]);

  const handleDemoLogin = () => {
    login();
    navigate(returnTo, { replace: true });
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
            Sign In
          </h1>
          <p className="text-sm mb-5" style={{ color: '#AAB3C5' }}>
            Sign in to your Pikeswop account to continue. For demo, use the button below.
          </p>
          <PrimaryButton type="button" onClick={handleDemoLogin} className="w-full">
            Demo Login
          </PrimaryButton>
        </div>
      </div>
    </AppShell>
  );
}
