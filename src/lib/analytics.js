/**
 * Bridge analytics events - integrate with your analytics provider
 */
export const BRIDGE_EVENTS = {
  bridge_disclosure_view: 'bridge_disclosure_view',
  bridge_proceed_click: 'bridge_proceed_click',
  bridge_session_created: 'bridge_session_created',
  bridge_pay_view: 'bridge_pay_view',
  bridge_payment_view: 'bridge_payment_view',
  bridge_ref_input: 'bridge_ref_input',
  bridge_verify_click: 'bridge_verify_click',
  bridge_verify_success: 'bridge_verify_success',
  bridge_verify_fail: 'bridge_verify_fail',
  bridge_verify_fail_invalid: 'bridge_verify_fail_invalid',
  bridge_verify_fail_not_found: 'bridge_verify_fail_not_found',
  bridge_decision_view: 'bridge_decision_view',
  bridge_choose_merchant: 'bridge_choose_merchant',
  bridge_choose_withdraw: 'bridge_choose_withdraw',
  bridge_transfer_success: 'bridge_transfer_success',
  bridge_transfer_fail: 'bridge_transfer_fail',
  bridge_session_expired: 'bridge_session_expired',
  bridge_session_refresh: 'bridge_session_refresh',
};

export function trackBridgeEvent(event, props = {}) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', event, props);
  }
  if (import.meta.env.DEV) {
    console.log('[Bridge Analytics]', event, props);
  }
}
