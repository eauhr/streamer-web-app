import { cacheControlFor, fetchTmdbUpstream, getProxyPath, isAllowedTmdbPath } from '../_lib/proxy.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.setHeader('Cache-Control', 'no-store');
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const requestUrl = new URL(req.url || '/', 'http://localhost');
  const path = getProxyPath(req, requestUrl);
  const token = process.env.TMDB_API_READ_TOKEN;
  const apiKey = process.env.TMDB_API_KEY;

  if (path === '/status') {
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ enabled: Boolean(token || apiKey) });
    return;
  }

  if (!isAllowedTmdbPath(path)) {
    res.setHeader('Cache-Control', 'no-store');
    res.status(404).json({ error: 'TMDB endpoint not allowed' });
    return;
  }

  if (!token && !apiKey) {
    res.setHeader('Cache-Control', 'no-store');
    res.status(503).json({ error: 'TMDB API credentials are not configured' });
    return;
  }

  try {
    const upstream = await fetchTmdbUpstream(path, requestUrl.searchParams, { token, apiKey });
    res.status(upstream.status);
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Cache-Control', upstream.ok ? cacheControlFor(path) : 'no-store');
    res.send(await upstream.text());
  } catch (error) {
    const status = error.name === 'TimeoutError' ? 504 : 502;
    res.setHeader('Cache-Control', 'no-store');
    res.status(status).json({ error: 'TMDB request failed' });
  }
}
