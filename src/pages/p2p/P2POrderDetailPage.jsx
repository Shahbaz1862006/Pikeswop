import { useParams, useNavigate, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import AppShell from '../../components/pikeswop/AppShell';
import PrimaryButton from '../../components/pikeswop/PrimaryButton';
import { p2pApi } from '../../data/api.js';

export default function P2POrderDetailPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();

  const { data: order, isLoading, isError } = useQuery({
    queryKey: ['p2p-order', orderId],
    queryFn: () => p2pApi.getOrder(orderId),
    enabled: !!orderId,
  });

  if (isLoading || !order) {
    return (
      <AppShell>
        <div className="py-8 text-center" style={{ color: '#AAB3C5' }}>Loading order...</div>
      </AppShell>
    );
  }

  if (isError || order.status === 'NOT_FOUND') {
    return (
      <AppShell>
        <div className="py-8 max-w-md">
          <p className="mb-4" style={{ color: '#AAB3C5' }}>Order not found.</p>
          <Link to="/p2p/orders">
            <PrimaryButton>Back to Orders</PrimaryButton>
          </Link>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="py-8 max-w-lg">
        <h1 className="text-lg font-semibold mb-4" style={{ color: '#E6EAF2' }}>
          Order {order.id}
        </h1>
        <div
          className="p-4 rounded-md border mb-4"
          style={{ background: '#2F3951', borderColor: 'rgba(255,255,255,0.06)', borderRadius: 6 }}
        >
          <div className="space-y-2">
            <div className="flex justify-between">
              <span style={{ color: '#AAB3C5' }}>Status</span>
              <span style={{ color: '#E6ECF5', fontWeight: 600 }}>{order.status}</span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: '#AAB3C5' }}>Side</span>
              <span style={{ color: '#E6ECF5' }}>{order.side}</span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: '#AAB3C5' }}>Amount (INR)</span>
              <span style={{ color: '#E6ECF5' }}>{order.amount?.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: '#AAB3C5' }}>Amount (USDT)</span>
              <span style={{ color: '#E6ECF5' }}>{order.amountCrypto?.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: '#AAB3C5' }}>Price</span>
              <span style={{ color: '#E6ECF5' }}>{order.price} INR</span>
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          <PrimaryButton onClick={() => navigate('/p2p/buy-sell')}>New Trade</PrimaryButton>
          <Link to="/p2p/orders">
            <button
              type="button"
              className="px-4 py-2 rounded-md border"
              style={{ color: '#AAB3C5', borderColor: 'rgba(255,255,255,0.2)' }}
            >
              View All Orders
            </button>
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
