import { timingSafeEqual } from 'node:crypto';
export function authorized(request: Request) {
  const secret = process.env.MILCHKONFEKT_TOKEN;
  if (process.env.NODE_ENV !== 'development' || process.env.MILCHKONFEKT_LOCAL !== '1' || !secret || secret.length < 24) return false;
  const url = new URL(request.url);
  const host = request.headers.get('host');
  if (!host || !/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host)) return false;
  // Next's Node adapter may normalize request.url to localhost even when the
  // browser uses 127.0.0.1. Validate both loopback names, then use the actual
  // Host header for the browser's same-origin check.
  if (!['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)) return false;
  const origin = request.headers.get('origin');
  if ((origin && origin !== `${url.protocol}//${host}`) || request.headers.get('sec-fetch-site') === 'cross-site') return false;
  const token = request.headers.get('authorization')?.replace(/^Bearer /, '') ?? '';
  return Buffer.byteLength(token) === Buffer.byteLength(secret) && timingSafeEqual(Buffer.from(token), Buffer.from(secret));
}
