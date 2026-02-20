/**
 * Bridge API - uses data client with automatic mock fallback
 */

import { bridgeApi as api } from '../data/api.js';

export function createSession(params) {
  return api.createSession(params);
}

export function getSession(sessionId) {
  return api.getSession(sessionId);
}

export function verifyReference(sessionId, referenceId) {
  return api.verify(sessionId, referenceId);
}

export function refreshSession(sessionId) {
  return api.refresh(sessionId);
}

export function transferToMerchant(sessionId) {
  return api.transferToMerchant(sessionId);
}

export function selectWithdraw(sessionId) {
  return api.selectWithdraw(sessionId);
}

export function getKycStatus(sessionId) {
  return api.getKycStatus(sessionId);
}
