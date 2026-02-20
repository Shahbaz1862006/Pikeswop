/**
 * Pikeswop API Service
 * Replace these mock implementations with actual Pikeswop API calls
 * for UPI/Netbanking payment processing and transaction verification.
 */

const API_BASE = import.meta.env.VITE_PIKESWOP_API_URL || 'https://api.pikeswop.com';

/**
 * Verify a payment using the Reference ID (UTR/Transaction Number)
 * @param {string} referenceId - 12-digit reference number from banking receipt
 * @returns {Promise<{ valid: boolean; transactionId?: string; amount?: number; error?: string }>}
 */
export async function verifyPayment(referenceId) {
  // TODO: Replace with actual API call
  // const response = await fetch(`${API_BASE}/v1/payments/verify`, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ referenceId }),
  // });
  // const data = await response.json();
  // return data;

  // Demo: Simulate 2s delay, accept 123456789012
  await new Promise((r) => setTimeout(r, 2000));
  return {
    valid: referenceId === '123456789012',
    transactionId: referenceId === '123456789012' ? 'txn_demo_001' : undefined,
    amount: referenceId === '123456789012' ? 10000 : undefined,
  };
}

/**
 * Send crypto-credits to merchant account
 * @param {string} transactionId - Verified transaction ID
 * @returns {Promise<{ success: boolean; balance?: number }>}
 */
export async function sendToMerchant(transactionId) {
  // TODO: Replace with actual API call
  await new Promise((r) => setTimeout(r, 500));
  return { success: true };
}

/**
 * Initiate withdrawal to external wallet (requires KYC)
 * @param {string} transactionId - Verified transaction ID
 * @returns {Promise<{ redirectUrl: string }>}
 */
export async function initiateWithdrawal(transactionId) {
  // TODO: Replace with actual API call
  return {
    redirectUrl: 'https://pikeswop.com/signup?flow=kyc',
  };
}
