import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import AppShell from '../../components/pikeswop/AppShell';
import SegmentedTabs from '../../components/pikeswop/SegmentedTabs';
import FilterBar from '../../components/pikeswop/FilterBar';
import DataTable from '../../components/pikeswop/DataTable';
import DataSourceBadge from '../../components/ui/DataSourceBadge';
import { p2pApi } from '../../data/api.js';

export default function P2PBuySellPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState('buy');
  const [asset, setAsset] = useState('USDT_TRON');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [amount, setAmount] = useState('');

  const createOrderMutation = useMutation({
    mutationFn: ({ ad, amount: amt }) =>
      p2pApi.createOrder(ad.id, amt || ad.minLimit, activeTab === 'buy' ? 'BUY' : 'SELL'),
    onSuccess: (order) => {
      queryClient.invalidateQueries({ queryKey: ['p2p-orders'] });
      navigate(`/p2p/orders/${order.id}`, { replace: true });
    },
  });

  const handleAdAction = (ad) => {
    const amountToUse = amount && parseFloat(amount) ? parseFloat(amount) : ad.minLimit;
    createOrderMutation.mutate({ ad, amount: amountToUse });
  };

  const { data: assets = [], isLoading: assetsLoading } = useQuery({
    queryKey: ['p2p-assets'],
    queryFn: () => p2pApi.getAssets(),
    staleTime: 60_000,
  });

  const { data: paymentMethods = [], isLoading: pmLoading } = useQuery({
    queryKey: ['p2p-payment-methods'],
    queryFn: () => p2pApi.getPaymentMethods(),
    staleTime: 60_000,
  });

  const { data: ads = [], isLoading: adsLoading, isError: adsError, refetch: refetchAds } = useQuery({
    queryKey: ['p2p-ads', asset, activeTab, paymentMethod, amount],
    queryFn: () =>
      p2pApi.getAds({
        asset,
        side: activeTab === 'buy' ? 'BUY' : 'SELL',
        ...(paymentMethod && { paymentMethod }),
        ...(amount && parseFloat(amount) && { amount: parseFloat(amount) }),
      }),
    staleTime: 30_000,
  });

  const isLoading = assetsLoading || pmLoading || adsLoading;

  return (
    <AppShell>
      <DataSourceBadge />
      <div style={{ paddingTop: 0 }}>
        <SegmentedTabs
          tabs={[
            { id: 'buy', label: 'BUY' },
            { id: 'sell', label: 'SELL' },
          ]}
          activeTab={activeTab}
          onChange={setActiveTab}
        />

        <FilterBar
          assets={assets}
          paymentMethods={paymentMethods}
          selectedAsset={asset}
          selectedPaymentMethod={paymentMethod}
          amount={amount}
          onAssetChange={setAsset}
          onPaymentMethodChange={setPaymentMethod}
          onAmountChange={setAmount}
          onRefresh={refetchAds}
          isLoading={isLoading}
        />

        <DataTable
          ads={ads}
          side={activeTab}
          isLoading={adsLoading}
          isError={adsError}
          onRetry={refetchAds}
          onAction={handleAdAction}
          isCreating={createOrderMutation.isPending}
        />
      </div>
    </AppShell>
  );
}
