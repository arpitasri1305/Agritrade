import config from '../config/config.json';

const BASE_URL = config.api_host_url?.replace(/\/$/, '') || '';

export async function apiRequest(path, options = {}) {
  const urlPath = typeof path === 'string' ? path : '';
  const url = `${BASE_URL}${urlPath.startsWith('/') ? '' : '/'}${urlPath}`;

  const defaultHeaders = {
    'Content-Type': 'application/json'
  };

  const finalOptions = {
    method: 'GET',
    // Avoid sending cookies by default to prevent CORS issues with json-server
    ...options,
    headers: {
      ...defaultHeaders,
      ...(options.headers || {})
    }
  };

  const response = await fetch(url, finalOptions);
  if (!response.ok) {
    const text = await response.text().catch(() => '');
    const error = new Error(`Request failed: ${response.status}`);
    error.status = response.status;
    error.body = text;
    throw error;
  }

  const contentType = response.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    return response.json();
  }
  return response.text();
}

export function buildQuery(params) {
  const usp = new URLSearchParams();
  Object.entries(params || {}).forEach(([key, value]) => {
    if (value === undefined || value === null) return;
    usp.append(key, String(value));
  });
  const qs = usp.toString();
  return qs ? `?${qs}` : '';
}


