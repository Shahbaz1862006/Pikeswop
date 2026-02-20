export function mockAssets() {
  return [{ id: '1', symbol: 'USDT_TRON', network: 'Tron', label: 'USDT(Tron)' }];
}

export function mockAssetsForFilter() {
  return [{ symbol: 'USDT_TRON', id: '1', label: 'USDT(Tron)' }];
}

export function mockPaymentMethods() {
  return [
    { id: '1', name: 'GooglePay' },
    { id: '2', name: 'UPI' },
    { id: '3', name: 'Bank Transfer' },
  ];
}

const MOCK_ADVERTISERS = [
  { id: 'a1', displayName: 'Kunal Ransing', isVerified: true, completionRate: 98, ordersCount: 124 },
  { id: 'a2', displayName: 'Rahul Sharma', isVerified: true, completionRate: 95, ordersCount: 89 },
  { id: 'a3', displayName: 'Priya Patel', isVerified: false, completionRate: 88, ordersCount: 45 },
  { id: 'a4', displayName: 'Amit Kumar', isVerified: true, completionRate: 100, ordersCount: 256 },
];

const MOCK_BUY_ADS = [
  { id: '1', advertiser: MOCK_ADVERTISERS[0], price: 110, available: 50000, availableCrypto: 454.55, minLimit: 50, maxLimit: 5000, paymentMethod: { name: 'GooglePay' }, side: 'BUY' },
  { id: '2', advertiser: MOCK_ADVERTISERS[0], price: 109, available: 25000, availableCrypto: 229.36, minLimit: 100, maxLimit: 10000, paymentMethod: { name: 'UPI' }, side: 'BUY' },
  { id: '3', advertiser: MOCK_ADVERTISERS[1], price: 111, available: 75000, availableCrypto: 675.68, minLimit: 500, maxLimit: 25000, paymentMethod: { name: 'GooglePay' }, side: 'BUY' },
  { id: '4', advertiser: MOCK_ADVERTISERS[1], price: 110.5, available: 100000, availableCrypto: 904.98, minLimit: 1000, maxLimit: 50000, paymentMethod: { name: 'Bank Transfer' }, side: 'BUY' },
  { id: '5', advertiser: MOCK_ADVERTISERS[2], price: 108, available: 15000, availableCrypto: 138.89, minLimit: 50, maxLimit: 3000, paymentMethod: { name: 'GooglePay' }, side: 'BUY' },
  { id: '6', advertiser: MOCK_ADVERTISERS[2], price: 109.5, available: 30000, availableCrypto: 273.97, minLimit: 200, maxLimit: 15000, paymentMethod: { name: 'UPI' }, side: 'BUY' },
  { id: '7', advertiser: MOCK_ADVERTISERS[3], price: 110, available: 200000, availableCrypto: 1818.18, minLimit: 100, maxLimit: 100000, paymentMethod: { name: 'GooglePay' }, side: 'BUY' },
  { id: '8', advertiser: MOCK_ADVERTISERS[3], price: 110, available: 50000, availableCrypto: 454.55, minLimit: 50, maxLimit: 5000, paymentMethod: { name: 'Bank Transfer' }, side: 'BUY' },
];

const MOCK_SELL_ADS = [
  { id: 's1', advertiser: MOCK_ADVERTISERS[0], price: 109.5, available: 30000, availableCrypto: 273.97, minLimit: 100, maxLimit: 15000, paymentMethod: { name: 'GooglePay' }, side: 'SELL' },
  { id: 's2', advertiser: MOCK_ADVERTISERS[0], price: 110, available: 45000, availableCrypto: 409.09, minLimit: 200, maxLimit: 20000, paymentMethod: { name: 'UPI' }, side: 'SELL' },
  { id: 's3', advertiser: MOCK_ADVERTISERS[1], price: 111, available: 80000, availableCrypto: 720.72, minLimit: 500, maxLimit: 30000, paymentMethod: { name: 'Bank Transfer' }, side: 'SELL' },
  { id: 's4', advertiser: MOCK_ADVERTISERS[1], price: 110.5, available: 60000, availableCrypto: 542.99, minLimit: 1000, maxLimit: 25000, paymentMethod: { name: 'GooglePay' }, side: 'SELL' },
  { id: 's5', advertiser: MOCK_ADVERTISERS[2], price: 108.5, available: 20000, availableCrypto: 184.33, minLimit: 50, maxLimit: 5000, paymentMethod: { name: 'UPI' }, side: 'SELL' },
  { id: 's6', advertiser: MOCK_ADVERTISERS[3], price: 110, available: 100000, availableCrypto: 909.09, minLimit: 100, maxLimit: 50000, paymentMethod: { name: 'GooglePay' }, side: 'SELL' },
];

export function mockAds(params = {}) {
  const side = (params.side || 'BUY').toUpperCase();
  const allAds = side === 'SELL' ? MOCK_SELL_ADS : MOCK_BUY_ADS;
  let filtered = [...allAds];

  if (params.paymentMethod) {
    filtered = filtered.filter((ad) =>
      (ad.paymentMethod?.name || '').toLowerCase().includes(String(params.paymentMethod).toLowerCase())
    );
  }
  if (params.amount && parseFloat(params.amount) > 0) {
    const amt = parseFloat(params.amount);
    filtered = filtered.filter((ad) => amt >= ad.minLimit && amt <= ad.maxLimit);
  }

  return filtered;
}

export function mockAdvertiser(id) {
  const advs = {
    a1: { id: 'a1', displayName: 'Kunal Ransing', isVerified: true, completionRate: 98, ordersCount: 124, ads: [] },
  };
  return advs[id] || advs.a1;
}

let mockOrderIdCounter = 1000;

export function mockCreateOrder(adId, amount, side) {
  const orderId = `ord_${++mockOrderIdCounter}`;
  const allAds = [...MOCK_BUY_ADS, ...MOCK_SELL_ADS];
  const ad = allAds.find((a) => a.id === adId) || MOCK_BUY_ADS[0];
  const price = ad.price || 110;
  const amountCrypto = amount / price;
  return Promise.resolve({
    id: orderId,
    adId,
    ad,
    amount,
    amountCrypto,
    price,
    side: side || 'BUY',
    status: 'PENDING_PAYMENT',
    createdAt: new Date().toISOString(),
    expiresAt: new Date(Date.now() + 15 * 60 * 1000).toISOString(),
  });
}

export function mockOrders() {
  return [
    { id: 'ord_1', adId: '1', amount: 5000, amountCrypto: 45.45, price: 110, side: 'BUY', status: 'COMPLETED', createdAt: '2025-02-18T10:00:00Z', paymentMethod: 'GooglePay' },
    { id: 'ord_2', adId: '2', amount: 2000, amountCrypto: 18.35, price: 109, side: 'BUY', status: 'PENDING_PAYMENT', createdAt: new Date().toISOString(), paymentMethod: 'UPI' },
    { id: 'ord_3', adId: 's1', amount: 3000, amountCrypto: 27.4, price: 109.5, side: 'SELL', status: 'IN_ESCROW', createdAt: '2025-02-17T14:30:00Z', paymentMethod: 'GooglePay' },
  ];
}

export function mockGetOrder(orderId) {
  const orders = mockOrders();
  const order = orders.find((o) => o.id === orderId);
  return Promise.resolve(order || { id: orderId, status: 'NOT_FOUND' });
}

export function mockWallet() {
  return {
    balances: [
      { asset: 'USDT', network: 'Tron', balance: 1250.5, locked: 27.4, available: 1223.1 },
      { asset: 'INR', balance: 15000, locked: 0, available: 15000 },
    ],
    depositAddresses: [
      { asset: 'USDT', network: 'Tron', address: 'TXYZop...7k9m', memo: null },
    ],
    recentTransactions: [
      { id: 'tx1', type: 'DEPOSIT', asset: 'USDT', amount: 500, status: 'COMPLETED', createdAt: '2025-02-18T09:00:00Z' },
      { id: 'tx2', type: 'P2P_BUY', asset: 'USDT', amount: 45.45, status: 'COMPLETED', createdAt: '2025-02-18T10:00:00Z' },
      { id: 'tx3', type: 'P2P_SELL', asset: 'USDT', amount: -27.4, status: 'PENDING', createdAt: new Date().toISOString() },
    ],
  };
}

export function mockAccount() {
  return {
    email: 'user@example.com',
    displayName: 'Demo User',
    kycStatus: 'VERIFIED',
    kycLevel: 2,
    createdAt: '2024-01-15T00:00:00Z',
    limits: { dailyLimit: 100000, monthlyLimit: 500000 },
  };
}
