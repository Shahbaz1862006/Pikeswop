import { useQuery } from '@tanstack/react-query';
import AppShell from '../../components/pikeswop/AppShell';
import DataSourceBadge from '../../components/ui/DataSourceBadge';
import { BadgeCheck } from 'lucide-react';
import { p2pApi } from '../../data/api.js';

export default function P2PAccountPage() {
  const { data: account, isLoading, isError } = useQuery({
    queryKey: ['p2p-account'],
    queryFn: () => p2pApi.getAccount(),
    staleTime: 60_000,
  });

  if (isLoading || !account) {
    return (
      <AppShell>
        <DataSourceBadge />
        <div className="py-8 text-center" style={{ color: '#AAB3C5' }}>Loading account...</div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <DataSourceBadge />
      <div className="py-8">
        <h1 className="text-lg font-semibold mb-4" style={{ color: '#E6EAF2' }}>Account</h1>

        <div className="space-y-4 max-w-md">
          <div className="p-4 rounded-md border" style={{ background: '#2F3951', borderColor: 'rgba(255,255,255,0.06)' }}>
            <div className="flex items-center gap-2 mb-2">
              <span style={{ color: '#E6ECF5', fontWeight: 600 }}>{account.displayName || 'User'}</span>
              {account.kycStatus === 'VERIFIED' && (
                <BadgeCheck size={18} style={{ color: '#88BF40' }} />
              )}
            </div>
            <div className="text-sm" style={{ color: '#AAB3C5' }}>{account.email}</div>
          </div>

          <div className="p-4 rounded-md border" style={{ background: '#2F3951', borderColor: 'rgba(255,255,255,0.06)' }}>
            <h2 className="text-sm font-medium mb-2" style={{ color: '#AAB3C5' }}>KYC Status</h2>
            <div className="flex items-center gap-2">
              <span
                className="px-2 py-0.5 rounded text-sm font-medium"
                style={{
                  background: account.kycStatus === 'VERIFIED' ? 'rgba(136,191,64,0.2)' : 'rgba(251,191,36,0.2)',
                  color: account.kycStatus === 'VERIFIED' ? '#88BF40' : '#fbbf24',
                }}
              >
                {account.kycStatus || 'PENDING'}
              </span>
              {account.kycLevel && (
                <span className="text-xs" style={{ color: '#AAB3C5' }}>Level {account.kycLevel}</span>
              )}
            </div>
          </div>

          {account.limits && (
            <div className="p-4 rounded-md border" style={{ background: '#2F3951', borderColor: 'rgba(255,255,255,0.06)' }}>
              <h2 className="text-sm font-medium mb-2" style={{ color: '#AAB3C5' }}>Limits</h2>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span style={{ color: '#AAB3C5' }}>Daily</span>
                  <span style={{ color: '#E6ECF5' }}>₹{account.limits.dailyLimit?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ color: '#AAB3C5' }}>Monthly</span>
                  <span style={{ color: '#E6ECF5' }}>₹{account.limits.monthlyLimit?.toLocaleString()}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
