export const TMDB_ALLOWED_PATH = /^\/(?:search\/(?:multi|tv)|configuration\/languages|trending\/all\/(?:day|week)|discover\/(?:movie|tv)|genre\/(?:movie|tv)\/list|watch\/providers\/regions|person\/\d+(?:\/combined_credits)?|(?:movie|tv)\/\d+(?:\/(?:watch\/providers|recommendations))?)$/;

export const TMDB_ALLOWED_PARAMS = new Set([
  'query', 'page', 'language', 'include_adult', 'sort_by', 'with_genres',
  'with_original_language', 'vote_count.gte', 'append_to_response',
]);

export const isAllowedTmdbPath = (path) => TMDB_ALLOWED_PATH.test(path);

export const cacheControlFor = (path) => path.startsWith('/search/')
  ? 'public, max-age=60, s-maxage=600, stale-while-revalidate=3600'
  : 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400';

export function getProxyPath(req, requestUrl) {
  const routePath = req.query?.path;
  if (Array.isArray(routePath) && routePath.length) return `/${routePath.join('/')}`;
  if (typeof routePath === 'string' && routePath) return `/${routePath.replace(/^\/+/, '')}`;

  const queryPath = requestUrl.searchParams.get('path');
  if (queryPath) return queryPath.startsWith('/') ? queryPath : `/${queryPath}`;

  const pathname = requestUrl.pathname.replace(/^\/api\/tmdb(?=\/|$)/, '');
  if (!pathname || pathname === '/') return '/';
  return pathname.startsWith('/') ? pathname : `/${pathname}`;
}

export function buildTmdbUrl(path, searchParams, apiKey) {
  const target = new URL(`https://api.themoviedb.org/3${path}`);
  for (const [key, value] of searchParams) {
    if (!TMDB_ALLOWED_PARAMS.has(key)) continue;
    if (key === 'append_to_response' && value !== 'credits,videos') continue;
    target.searchParams.set(key, value);
  }
  if (apiKey) target.searchParams.set('api_key', apiKey);
  return target;
}

export async function fetchTmdbUpstream(path, searchParams, { token, apiKey, fetchImpl = fetch }) {
  if (!isAllowedTmdbPath(path)) throw new Error('TMDB endpoint not allowed');
  const target = buildTmdbUrl(path, searchParams, token ? null : apiKey);
  return fetchImpl(target, {
    headers: {
      accept: 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    signal: AbortSignal.timeout(15000),
  });
}
