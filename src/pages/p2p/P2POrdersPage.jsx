import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import AppShell from '../../components/pikeswop/AppShell';
import DataSourceBadge from '../../components/ui/DataSourceBadge';
import { p2pApi } from '../../data/api.js';

const STATUS_COLORS = {
  PENDING_PAYMENT: '#fbbf24',
  IN_ESCROW: '#3b82f6',
  COMPLETED: '#88BF40',
  CANCELLED: '#AAB3C5',
};

export default function P2POrdersPage() {
  const { data: orders = [], isLoading, isError, refetch } = useQuery({
    queryKey: ['p2p-orders'],
    queryFn: () => p2pApi.getOrders(),
    staleTime: 30_000,
  });

  if (isLoading) {
    return (
      <AppShell>
        <DataSourceBadge />
        <div className="py-8 text-center" style={{ color: '#AAB3C5' }}>Loading orders...</div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <DataSourceBadge />
      <div className="py-8">
        <h1 className="text-lg font-semibold mb-4" style={{ color: '#E6EAF2' }}>Your Orders</h1>
        {isError ? (
          <p className="text-sm mb-4" style={{ color: '#F05B5B' }}>Failed to load orders.</p>
        ) : orders.length === 0 ? (
          <p className="text-sm mb-4" style={{ color: '#AAB3C5' }}>No orders yet. Start trading on Buy/Sell.</p>
        ) : (
          <div
            className="rounded-md border overflow-hidden"
            style={{ background: '#2F3951', borderColor: 'rgba(255,255,255,0.06)' }}
          >
            {orders.map((order) => (
              <Link
                key={order.id}
                to={`/p2p/orders/${order.id}`}
                className="block px-6 py-4 border-t hover:bg-white/5 transition-colors"
                style={{ borderColor: 'rgba(255,255,255,0.05)' }}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <span className="font-medium" style={{ color: '#E6ECF5' }}>{order.id}</span>
                    <span className="ml-2 text-sm" style={{ color: '#AAB3C5' }}>
                      {order.side} • {order.amount?.toLocaleString()} INR
                    </span>
                  </div>
                  <span
                    className="px-2 py-0.5 rounded text-xs font-medium"
                    style={{ background: `${STATUS_COLORS[order.status] || '#AAB3C5'}20`, color: STATUS_COLORS[order.status] || '#AAB3C5' }}
                  >
                    {order.status}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
        <Link to="/p2p/buy-sell" className="inline-block mt-4 text-sm" style={{ color: '#88BF40' }}>
          Go to Buy/Sell →
        </Link>
      </div>
    </AppShell>
  );
}
