/**
 * API layer - uses data client with automatic mock fallback
 */

import { apiFetch, apiFetchWithFallback, getLastDataSource } from './client.js';
import {
  mockCreateSession,
  mockGetSession,
  mockVerify,
  mockRefresh,
  mockTransferToMerchant,
  mockSelectWithdraw,
  mockGetKycStatus,
  mockAssets,
  mockPaymentMethods,
  mockAds,
  mockCreateOrder,
  mockOrders,
  mockGetOrder,
  mockWallet,
  mockAccount,
} from './mocks/index.js';

export { getLastDataSource };

const BRIDGE = '/bridge';
const P2P = '/p2p';

export const bridgeApi = {
  async createSession(params) {
    const body = {
      merchantId: params.merchantId || 'demo_merchant',
      amountFiat: params.amountFiat ?? 10000,
      fiatCurrency: params.fiatCurrency || 'INR',
      merchantReturnUrl: params.returnUrl || params.merchantReturnUrl || (typeof window !== 'undefined' ? window.location.origin + '/' : 'http://localhost:5173/'),
      merchantName: params.merchantName,
    };
    return apiFetchWithFallback(
      `${BRIDGE}/sessions`,
      { method: 'POST', body },
      () => mockCreateSession(params)
    );
  },

  async getSession(sessionId) {
    return apiFetchWithFallback(
      `${BRIDGE}/sessions/${sessionId}`,
      {},
      () => mockGetSession(sessionId)
    );
  },

  async verify(sessionId, referenceId) {
    try {
      const res = await apiFetch(`${BRIDGE}/sessions/${sessionId}/verify`, {
        method: 'POST',
        body: { referenceId },
      });
      return res;
    } catch (e) {
      return mockVerify(sessionId, referenceId);
    }
  },

  async refresh(sessionId) {
    return apiFetchWithFallback(
      `${BRIDGE}/sessions/${sessionId}/refresh`,
      { method: 'POST' },
      () => mockRefresh(sessionId)
    );
  },

  async transferToMerchant(sessionId) {
    return apiFetchWithFallback(
      `${BRIDGE}/sessions/${sessionId}/transfer-to-merchant`,
      { method: 'POST' },
      () => mockTransferToMerchant(sessionId)
    );
  },

  async selectWithdraw(sessionId) {
    return apiFetchWithFallback(
      `${BRIDGE}/sessions/${sessionId}/select-withdraw`,
      { method: 'POST' },
      () => mockSelectWithdraw(sessionId)
    );
  },

  async getKycStatus(sessionId) {
    return apiFetchWithFallback(
      `${BRIDGE}/sessions/${sessionId}/kyc-status`,
      {},
      () => mockGetKycStatus(sessionId)
    );
  },
};

export const p2pApi = {
  async getAssets() {
    return apiFetchWithFallback(`${P2P}/assets`, {}, () => mockAssets());
  },

  async getPaymentMethods() {
    return apiFetchWithFallback(`${P2P}/payment-methods`, {}, () => mockPaymentMethods());
  },

  async getAds(params = {}) {
    const q = new URLSearchParams(params).toString();
    return apiFetchWithFallback(
      `${P2P}/ads${q ? `?${q}` : ''}`,
      {},
      () => mockAds(params)
    );
  },

  async createOrder(adId, amount, side) {
    return apiFetchWithFallback(
      `${P2P}/orders`,
      { method: 'POST', body: { adId, amount, side } },
      () => mockCreateOrder(adId, amount, side)
    );
  },

  async getOrders() {
    return apiFetchWithFallback(`${P2P}/orders`, {}, () => mockOrders());
  },

  async getOrder(orderId) {
    return apiFetchWithFallback(
      `${P2P}/orders/${orderId}`,
      {},
      () => mockGetOrder(orderId)
    );
  },

  async getWallet() {
    return apiFetchWithFallback(`${P2P}/wallet`, {}, () => mockWallet());
  },

  async getAccount() {
    return apiFetchWithFallback(`${P2P}/account`, {}, () => mockAccount());
  },
};
