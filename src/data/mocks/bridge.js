const MOCK_SESSIONS = new Map();
const VERIFY_ATTEMPTS = new Map();
const MAX_VERIFY_ATTEMPTS = 5;
const COOLDOWN_MS = 60_000;

function delay(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function getMockSession(sessionId) {
  const s = MOCK_SESSIONS.get(sessionId);
  if (!s) {
    const err = new Error('Session not found');
    err.code = 'SESSION_NOT_FOUND';
    throw err;
  }
  return s;
}

function buildSession(sessionId, params = {}) {
  const amountFiat = params.amountFiat ?? 10000;
  const rate = 83.33;
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();
  const now = new Date().toISOString();
  return {
    sessionId,
    merchantId: params.merchantId || 'demo_merchant',
    merchantName: params.merchantName || 'Demo Forex Broker',
    merchantReturnUrl: params.returnUrl || params.merchantReturnUrl || (typeof window !== 'undefined' ? window.location.origin + '/' : 'http://localhost:5173/'),
    amountFiat,
    fiatCurrency: params.fiatCurrency || 'INR',
    asset: 'USDT_TRON',
    cryptoCreditAmount: Math.round(amountFiat / rate),
    paymentInstructions: {
      upiId: 'pikeswop@upi',
      bank: { accountName: 'Pikeswop Pvt Ltd', accountNumber: '****1234', ifsc: 'HDFC0001234', bankName: 'HDFC Bank' },
      bankDetails: { accountName: 'Pikeswop Pvt Ltd', accountNumber: '****1234', ifsc: 'HDFC0001234' },
    },
    quote: { rate, expiresAt },
    rules: { refDigitsOnly: true, refMinLen: 12, refMaxLen: 12, refIdMinLen: 12, refIdMaxLen: 12, digitsOnly: true },
    status: params.status || 'PAYMENT_PENDING',
    verifiedReferenceId: params.verifiedReferenceId,
    vaultBalance: params.vaultBalance,
    attempts: { verifyCount: 0, cooldownUntil: null },
    createdAt: now,
    updatedAt: now,
  };
}

export function mockBridgeSession(sessionId, overrides = {}) {
  return buildSession(sessionId, overrides);
}

export async function mockCreateSession(params) {
  await delay(200);
  const sessionId = `br_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
  const session = buildSession(sessionId, params);
  MOCK_SESSIONS.set(sessionId, session);
  return { sessionId };
}

export async function mockGetSession(sessionId) {
  await delay(150);
  const s = getMockSession(sessionId);
  return { ...s };
}

export async function mockVerify(sessionId, referenceId) {
  await delay(400);

  const session = getMockSession(sessionId);
  if (session.status !== 'PAYMENT_PENDING' && session.status !== 'PENDING') {
    const err = new Error('Session already used');
    err.code = 'EXPIRED_SESSION';
    throw err;
  }

  const now = Date.now();
  const attempts = VERIFY_ATTEMPTS.get(sessionId) || { count: 0, lockedUntil: 0 };
  if (attempts.lockedUntil > now) {
    const err = new Error('Too many attempts');
    err.code = 'TOO_MANY_ATTEMPTS';
    throw err;
  }

  const rules = session.rules || {};
  const minLen = rules.refIdMinLen ?? 12;
  const maxLen = rules.refIdMaxLen ?? 12;
  const digitsOnly = rules.digitsOnly !== false;
  const refRegex = digitsOnly ? new RegExp(`^\\d{${minLen},${maxLen}}$`) : new RegExp(`^[a-zA-Z0-9]{${minLen},${maxLen}}$`);
  if (!refRegex.test(referenceId)) {
    attempts.count++;
    if (attempts.count >= MAX_VERIFY_ATTEMPTS) attempts.lockedUntil = now + COOLDOWN_MS;
    VERIFY_ATTEMPTS.set(sessionId, attempts);
    const err = new Error('Invalid reference');
    err.code = 'INVALID_REFERENCE';
    throw err;
  }

  const validRefs = digitsOnly ? ['123456789012'] : ['123456789012', 'ABCD12345678'];
  if (!validRefs.includes(referenceId)) {
    attempts.count++;
    if (attempts.count >= MAX_VERIFY_ATTEMPTS) attempts.lockedUntil = now + COOLDOWN_MS;
    VERIFY_ATTEMPTS.set(sessionId, attempts);
    const err = new Error('Transaction not found');
    err.code = 'NOT_FOUND';
    throw err;
  }

  VERIFY_ATTEMPTS.set(sessionId, { count: 0, lockedUntil: 0 });
  session.status = 'VERIFIED';
  session.verifiedReferenceId = referenceId;
  session.vaultBalance = { asset: 'USDT_TRON', amount: session.cryptoCreditAmount };
  session.attempts = { verifyCount: 0, cooldownUntil: null };
  session.updatedAt = new Date().toISOString();

  return { status: 'VERIFIED', verifiedReferenceId: referenceId, vaultBalance: session.vaultBalance, verifiedAt: session.updatedAt };
}

export async function mockRefresh(sessionId) {
  await delay(200);
  const session = getMockSession(sessionId);
  const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();
  session.quote = { ...session.quote, expiresAt };
  return { quote: session.quote };
}

export async function mockTransferToMerchant(sessionId) {
  await delay(300);
  const session = getMockSession(sessionId);
  if (session.status !== 'VERIFIED') {
    const err = new Error('Session must be verified first');
    err.code = 'INVALID_STATE';
    throw err;
  }
  session.status = 'COMPLETED_MERCHANT';
  return {
    status: 'COMPLETED_MERCHANT',
    merchantCreditId: `mc_${Date.now()}`,
    redirectUrl: `${session.merchantReturnUrl}?bridgeSessionId=${sessionId}&status=success&credited=true`,
  };
}

export async function mockSelectWithdraw(sessionId) {
  await delay(150);
  const session = getMockSession(sessionId);
  if (session.status !== 'VERIFIED') {
    const err = new Error('Session must be verified first');
    err.code = 'INVALID_STATE';
    throw err;
  }
  session.status = 'WITHDRAW_SELECTED';
  return { status: 'WITHDRAW_SELECTED' };
}

export async function mockGetKycStatus(sessionId) {
  await delay(100);
  getMockSession(sessionId);
  return { kyc: 'NOT_STARTED' };
}
