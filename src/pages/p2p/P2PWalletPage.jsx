import { useQuery } from '@tanstack/react-query';
import AppShell from '../../components/pikeswop/AppShell';
import DataSourceBadge from '../../components/ui/DataSourceBadge';
import { p2pApi } from '../../data/api.js';

export default function P2PWalletPage() {
  const { data: wallet, isLoading, isError } = useQuery({
    queryKey: ['p2p-wallet'],
    queryFn: () => p2pApi.getWallet(),
    staleTime: 30_000,
  });

  if (isLoading || !wallet) {
    return (
      <AppShell>
        <DataSourceBadge />
        <div className="py-8 text-center" style={{ color: '#AAB3C5' }}>Loading wallet...</div>
      </AppShell>
    );
  }

  const { balances = [], depositAddresses = [], recentTransactions = [] } = wallet;

  return (
    <AppShell>
      <DataSourceBadge />
      <div className="py-8">
        <h1 className="text-lg font-semibold mb-4" style={{ color: '#E6EAF2' }}>Wallet</h1>

        <div className="mb-6">
          <h2 className="text-sm font-medium mb-3" style={{ color: '#AAB3C5' }}>Balances</h2>
          <div className="space-y-3">
            {balances.map((b) => (
              <div
                key={`${b.asset}-${b.network || ''}`}
                className="p-4 rounded-md border"
                style={{ background: '#2F3951', borderColor: 'rgba(255,255,255,0.06)' }}
              >
                <div className="flex justify-between">
                  <span style={{ color: '#E6ECF5' }}>{b.asset}{b.network ? ` (${b.network})` : ''}</span>
                  <span className="font-semibold" style={{ color: '#88BF40' }}>{b.available?.toLocaleString()}</span>
                </div>
                {b.locked > 0 && (
                  <div className="text-xs mt-1" style={{ color: '#AAB3C5' }}>Locked: {b.locked}</div>
                )}
              </div>
            ))}
          </div>
        </div>

        {depositAddresses.length > 0 && (
          <div className="mb-6">
            <h2 className="text-sm font-medium mb-3" style={{ color: '#AAB3C5' }}>Deposit Addresses</h2>
            <div className="space-y-2">
              {depositAddresses.map((d) => (
                <div key={`${d.asset}-${d.network}`} className="p-3 rounded-md border text-sm" style={{ background: '#2F3951', borderColor: 'rgba(255,255,255,0.06)' }}>
                  <span style={{ color: '#AAB3C5' }}>{d.asset} ({d.network}): </span>
                  <span style={{ color: '#E6ECF5' }}>{d.address}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div>
          <h2 className="text-sm font-medium mb-3" style={{ color: '#AAB3C5' }}>Recent Transactions</h2>
          {recentTransactions.length === 0 ? (
            <p className="text-sm" style={{ color: '#AAB3C5' }}>No transactions yet.</p>
          ) : (
            <div className="space-y-2">
              {recentTransactions.map((tx) => (
                <div key={tx.id} className="flex justify-between items-center p-3 rounded-md border" style={{ background: '#2F3951', borderColor: 'rgba(255,255,255,0.06)' }}>
                  <span style={{ color: '#E6ECF5' }}>{tx.type}</span>
                  <span style={{ color: tx.amount >= 0 ? '#88BF40' : '#fbbf24' }}>{tx.amount >= 0 ? '+' : ''}{tx.amount} {tx.asset}</span>
                  <span className="text-xs" style={{ color: '#AAB3C5' }}>{tx.status}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
