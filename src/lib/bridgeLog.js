const DEV = import.meta.env.DEV;

export function bridgeLog(event, data = {}) {
  if (DEV) {
    console.log(`[Bridge] ${event}`, data);
  }
}
