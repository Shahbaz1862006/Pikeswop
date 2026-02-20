import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ToastProvider } from './context/ToastContext';
import { SupportProvider } from './context/SupportContext';
import { AuthProvider } from './context/AuthContext';
import SupportModal from './components/bridge/SupportModal';
import AuthLoginPage from './pages/auth/AuthLoginPage';
import P2PBuySellPage from './pages/p2p/P2PBuySellPage';
import P2POrdersPage from './pages/p2p/P2POrdersPage';
import P2POrderDetailPage from './pages/p2p/P2POrderDetailPage';
import P2PWalletPage from './pages/p2p/P2PWalletPage';
import P2PAccountPage from './pages/p2p/P2PAccountPage';
import BridgeDisclosurePage from './pages/bridge/BridgeDisclosurePage';
import BridgePayPage from './pages/bridge/BridgePayPage';
import BridgeDecisionPage from './pages/bridge/BridgeDecisionPage';
import BridgeSuccessPage from './pages/bridge/BridgeSuccessPage';
import BridgeKycPage from './pages/bridge/BridgeKycPage';
import { BridgeErrorBoundary } from './components/bridge/BridgeErrorBoundary';

function BridgeRedirect({ to }) {
  const { sessionId } = useParams();
  return <Navigate to={`/bridge/${sessionId}/${to}`} replace />;
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: 1 },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <SupportProvider>
        <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<P2PBuySellPage />} />
            <Route path="/auth/login" element={<AuthLoginPage />} />
            <Route path="/wallet" element={<Navigate to="/p2p/wallet" replace />} />
            <Route path="/account" element={<Navigate to="/p2p/account" replace />} />
            <Route path="/p2p" element={<Navigate to="/p2p/buy-sell" replace />} />
            <Route path="/p2p/buy-sell" element={<P2PBuySellPage />} />
            <Route path="/p2p/orders" element={<P2POrdersPage />} />
            <Route path="/p2p/orders/:orderId" element={<P2POrderDetailPage />} />
            <Route path="/p2p/wallet" element={<P2PWalletPage />} />
            <Route path="/p2p/account" element={<P2PAccountPage />} />
            <Route path="/bridge/disclosure" element={<BridgeDisclosurePage />} />
            <Route path="/bridge/intro" element={<Navigate to="/bridge/disclosure" replace />} />
            <Route path="/bridge/:sessionId" element={<BridgeRedirect to="pay" />} />
            <Route path="/bridge/:sessionId/next" element={<BridgeRedirect to="decision" />} />
            <Route
              path="/bridge/:sessionId/pay"
              element={
                <BridgeErrorBoundary>
                  <BridgePayPage />
                </BridgeErrorBoundary>
              }
            />
            <Route
              path="/bridge/:sessionId/kyc"
              element={
                <BridgeErrorBoundary>
                  <BridgeKycPage />
                </BridgeErrorBoundary>
              }
            />
            <Route
              path="/bridge/:sessionId/decision"
              element={
                <BridgeErrorBoundary>
                  <BridgeDecisionPage />
                </BridgeErrorBoundary>
              }
            />
            <Route
              path="/bridge/:sessionId/success"
              element={
                <BridgeErrorBoundary>
                  <BridgeSuccessPage />
                </BridgeErrorBoundary>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
        <SupportModal />
        </AuthProvider>
        </SupportProvider>
      </ToastProvider>
    </QueryClientProvider>
  );
}

export default App;
