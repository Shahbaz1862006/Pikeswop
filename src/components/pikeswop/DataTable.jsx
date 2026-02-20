import PrimaryButton from './PrimaryButton';
import { BadgeCheck } from 'lucide-react';

const COLUMNS = ['Advertisers', 'Price', 'Available/Limit', 'Payment Method', 'Operation'];

function AdRow({ ad, side, onAction, disabled }) {
  const adv = ad.advertiser || {};
  const pm = ad.paymentMethod || {};
  const initial = (adv.displayName || adv.name || '?')[0].toUpperCase();

  return (
    <div
      className="grid gap-4 px-6 border-t"
      style={{
        minHeight: 82,
        borderColor: 'rgba(255,255,255,0.05)',
        gridTemplateColumns: '2.2fr 1fr 1.5fr 1.2fr 1fr',
        alignItems: 'center',
      }}
    >
      <div className="flex items-center gap-4">
        <div className="relative">
          <div
            className="rounded-full flex items-center justify-center shrink-0"
            style={{
              width: 48,
              height: 48,
              background: '#3A4A40',
              color: '#88BF40',
              fontSize: 18,
              fontWeight: 600,
            }}
          >
            {initial}
          </div>
          {adv.isVerified && (
            <span
              className="absolute rounded-full"
              style={{
                width: 10,
                height: 10,
                background: '#88BF40',
                bottom: 0,
                right: 0,
              }}
            />
          )}
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <span style={{ color: '#E6ECF5', fontSize: 15, fontWeight: 600 }}>
              {adv.displayName || adv.name || 'Advertiser'}
            </span>
            {adv.isVerified && (
              <BadgeCheck size={16} strokeWidth={1.75} style={{ color: '#88BF40' }} />
            )}
          </div>
          <div className="flex items-center gap-1 mt-1" style={{ color: '#AAB3C5', fontSize: 13 }}>
            <span>{adv.ordersCount ?? 0} Orders</span>
            <span> | </span>
            <span className="flex items-center gap-1">
              <span
                className="rounded-full shrink-0"
                style={{ width: 6, height: 6, background: (adv.completionRate || 0) >= 90 ? '#88BF40' : '#fbbf24' }}
              />
              {adv.completionRate ?? 0}% Completion
            </span>
          </div>
        </div>
      </div>

      <div>
        <span style={{ color: '#E6ECF5', fontSize: 16, fontWeight: 600 }}>
          {ad.price} INR
        </span>
      </div>

      <div className="flex flex-col" style={{ gap: 4 }}>
        <span style={{ color: '#E6ECF5', fontSize: 14, fontWeight: 500 }}>
          Available: {(ad.availableCrypto ?? ad.available / (ad.price || 1)).toFixed(2)} USDT
        </span>
        <span style={{ color: '#AAB3C5', fontSize: 13 }}>
          Limit: {ad.minLimit} - {ad.maxLimit} INR
        </span>
      </div>

      <div>
        <span style={{ color: '#E6ECF5', fontSize: 14, fontWeight: 400 }}>{pm.name || ad.paymentMethod || '—'}</span>
      </div>

      <div className="flex justify-end">
        <PrimaryButton onClick={() => onAction?.(ad)} disabled={disabled}>{disabled ? 'Creating...' : (side === 'buy' ? 'Buy' : 'Sell')}</PrimaryButton>
      </div>
    </div>
  );
}

export default function DataTable({ ads = [], side = 'buy', isLoading, isError, onRetry, onAction, isCreating }) {
  if (isLoading) {
    return (
      <div
        style={{
          marginTop: 22,
          background: '#2F3951',
          borderRadius: 6,
          border: '1px solid rgba(255,255,255,0.05)',
          padding: 48,
          textAlign: 'center',
          color: '#AAB3C5',
        }}
      >
        Loading ads...
      </div>
    );
  }

  if (isError) {
    return (
      <div
        style={{
          marginTop: 22,
          background: '#2F3951',
          borderRadius: 6,
          border: '1px solid rgba(245,91,91,0.3)',
          padding: 48,
          textAlign: 'center',
          color: '#AAB3C5',
        }}
      >
        <p className="mb-4">Failed to load ads.</p>
        <PrimaryButton onClick={onRetry}>Retry</PrimaryButton>
      </div>
    );
  }

  if (!ads || ads.length === 0) {
    return (
      <div
        style={{
          marginTop: 22,
          background: '#2F3951',
          borderRadius: 6,
          border: '1px solid rgba(255,255,255,0.05)',
          padding: 48,
          textAlign: 'center',
          color: '#AAB3C5',
        }}
      >
        No ads found. Try adjusting your filters.
      </div>
    );
  }

  return (
    <div
      style={{
        marginTop: 22,
        background: '#2F3951',
        borderRadius: 6,
        border: '1px solid rgba(255,255,255,0.05)',
        overflow: 'hidden',
      }}
    >
      <div
        className="grid gap-4 px-6"
        style={{
          height: 56,
          background: '#3A435A',
          gridTemplateColumns: '2.2fr 1fr 1.5fr 1.2fr 1fr',
          alignItems: 'center',
        }}
      >
        {COLUMNS.map((col) => (
          <span key={col} style={{ color: '#C8CFDA', fontSize: 13, fontWeight: 600 }}>
            {col}
          </span>
        ))}
      </div>

      {ads.map((ad) => (
        <AdRow key={ad.id} ad={ad} side={side} onAction={onAction} disabled={isCreating} />
      ))}
    </div>
  );
}
