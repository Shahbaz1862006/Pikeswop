/**
 * Unified API client with automatic mock fallback.
 * Tries backend first; on failure (timeout, 5xx, network error) falls back to mock.
 */

import { API_BASE, FORCE_MOCK, REQUEST_TIMEOUT_MS } from './config.js';

let lastDataSource = 'live';

export function getLastDataSource() {
  return lastDataSource;
}

function timeout(ms) {
  return new Promise((_, reject) => setTimeout(() => reject(new Error('Request timeout')), ms));
}

async function apiFetchRaw(url, options = {}) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: { 'Content-Type': 'application/json', ...options.headers },
    });
    clearTimeout(id);
    return res;
  } catch (e) {
    clearTimeout(id);
    throw e;
  }
}

export async function apiFetch(path, options = {}) {
  const url = `${API_BASE}${path}`;
  const method = options.method || 'GET';
  const body = options.body != null ? JSON.stringify(options.body) : undefined;

  if (FORCE_MOCK) {
    lastDataSource = 'mock';
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('pikeswop-datasource', { detail: 'mock' }));
    }
    throw new Error('FORCE_MOCK');
  }

  try {
    const res = await apiFetchRaw(url, { ...options, method, body });
    const text = await res.text();
    let data;
    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      throw new Error('Invalid JSON response');
    }

    if (!res.ok) {
      const err = new Error(data.message || res.statusText);
      err.code = data.code;
      err.status = res.status;
      throw err;
    }

    lastDataSource = 'live';
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('pikeswop-datasource', { detail: 'live' }));
    }
    return data;
  } catch (e) {
    lastDataSource = 'mock';
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('pikeswop-datasource', { detail: 'mock' }));
    }
    throw e;
  }
}

export async function apiFetchWithFallback(path, options, mockFn) {
  try {
    return await apiFetch(path, options);
  } catch {
    return mockFn();
  }
}
