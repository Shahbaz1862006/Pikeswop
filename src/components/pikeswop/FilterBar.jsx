import { useState } from 'react';
import { Search, RefreshCw } from 'lucide-react';

const inputStyle = {
  height: 42,
  paddingLeft: 16,
  paddingRight: 16,
  background: '#303A52',
  border: '1px solid rgba(255,255,255,0.06)',
  borderRadius: 6,
};

export default function FilterBar({
  assets = [],
  paymentMethods = [],
  selectedAsset = 'USDT_TRON',
  selectedPaymentMethod = '',
  amount = '',
  onAssetChange,
  onPaymentMethodChange,
  onAmountChange,
  onRefresh,
  isLoading = false,
}) {
  const [showAssetDropdown, setShowAssetDropdown] = useState(false);
  const [showPmDropdown, setShowPmDropdown] = useState(false);

  const assetLabel = assets.find((a) => a.symbol === selectedAsset)?.symbol || selectedAsset || 'USDT(Tron)';
  const pmLabel = selectedPaymentMethod || 'Payment Method';

  return (
    <div className="flex items-center flex-wrap" style={{ marginTop: 24, gap: 16 }}>
      <div className="relative">
        <button
          type="button"
          onClick={() => { setShowAssetDropdown((v) => !v); setShowPmDropdown(false); }}
          className="flex items-center rounded-md border"
          style={{ ...inputStyle, minWidth: 150 }}
        >
          <div
            className="w-[18px] h-[18px] rounded-full flex items-center justify-center shrink-0 mr-2"
            style={{ background: '#88BF40' }}
          >
            <span style={{ color: 'white', fontSize: 10, fontWeight: 700 }}>T</span>
          </div>
          <span className="flex-1 text-left" style={{ color: '#D6DCE8', fontSize: 14 }}>
            {assetLabel}
          </span>
          <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="#AAB3C5" strokeWidth={2}>
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
        {showAssetDropdown && (
          <div
            className="absolute top-full left-0 mt-1 py-1 rounded-md border z-10"
            style={{ ...inputStyle, minWidth: 150 }}
          >
            {(assets.length ? assets : [{ symbol: 'USDT_TRON', label: 'USDT(Tron)' }]).map((a) => (
              <button
                key={a.symbol || a.id}
                type="button"
                onClick={() => { onAssetChange?.(a.symbol || a.id); setShowAssetDropdown(false); }}
                className="block w-full text-left px-4 py-2 hover:bg-white/5"
                style={{ color: '#D6DCE8', fontSize: 14 }}
              >
                {a.label || a.symbol}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="relative">
        <button
          type="button"
          onClick={() => { setShowPmDropdown((v) => !v); setShowAssetDropdown(false); }}
          className="flex items-center rounded-md border"
          style={{ ...inputStyle, minWidth: 150 }}
        >
          <span className="flex-1 text-left" style={{ color: '#D6DCE8', fontSize: 14 }}>{pmLabel}</span>
          <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="#AAB3C5" strokeWidth={2} className="ml-2">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
        {showPmDropdown && (
          <div
            className="absolute top-full left-0 mt-1 py-1 rounded-md border z-10"
            style={{ ...inputStyle, minWidth: 150 }}
          >
            <button
              type="button"
              onClick={() => { onPaymentMethodChange?.(''); setShowPmDropdown(false); }}
              className="block w-full text-left px-4 py-2 hover:bg-white/5"
              style={{ color: '#D6DCE8', fontSize: 14 }}
            >
              All
            </button>
            {(paymentMethods.length ? paymentMethods : [{ name: 'GooglePay' }, { name: 'UPI' }, { name: 'Bank Transfer' }]).map((pm) => (
              <button
                key={pm.id || pm.name}
                type="button"
                onClick={() => { onPaymentMethodChange?.(pm.name); setShowPmDropdown(false); }}
                className="block w-full text-left px-4 py-2 hover:bg-white/5"
                style={{ color: '#D6DCE8', fontSize: 14 }}
              >
                {pm.name}
              </button>
            ))}
          </div>
        )}
      </div>

      <div
        className="flex items-center rounded-md border flex-1 min-w-[180px]"
        style={inputStyle}
      >
        <Search size={14} strokeWidth={1.75} style={{ color: '#AAB3C5', marginRight: 10 }} />
        <input
          type="text"
          placeholder="Amount Limit"
          value={amount}
          onChange={(e) => onAmountChange?.(e.target.value)}
          className="flex-1 bg-transparent outline-none"
          style={{ color: '#D6DCE8', fontSize: 14 }}
        />
      </div>

      <button
        type="button"
        onClick={() => onRefresh?.()}
        disabled={isLoading}
        className="flex items-center gap-2 rounded-md transition-all hover:opacity-90 disabled:opacity-50"
        style={{ color: '#88BF40', fontSize: 14, fontWeight: 500 }}
      >
        <RefreshCw size={16} strokeWidth={1.75} className={isLoading ? 'animate-spin' : ''} />
        <span>{isLoading ? 'Loading...' : 'Refresh'}</span>
      </button>
    </div>
  );
}
