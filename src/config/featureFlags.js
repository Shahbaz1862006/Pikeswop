/**
 * Feature flags - toggle features without redeploy
 * In production, these would come from env or remote config
 */
export const featureFlags = {
  bridgeEnabled: true,
};

export function isBridgeEnabled() {
  return !!featureFlags.bridgeEnabled;
}
