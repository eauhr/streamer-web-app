import { describe, expect, it } from 'vitest';
import { buildTmdbUrl, isAllowedTmdbPath } from '../../api/_lib/proxy.js';

describe('TMDB proxy allowlist', () => {
  it('accepts the catalog endpoints used by TeeV', () => {
    expect(isAllowedTmdbPath('/search/multi')).toBe(true);
    expect(isAllowedTmdbPath('/tv/1399/watch/providers')).toBe(true);
    expect(isAllowedTmdbPath('/movie/27205')).toBe(true);
  });

  it('rejects unknown paths and traversal attempts', () => {
    expect(isAllowedTmdbPath('/configuration')).toBe(false);
    expect(isAllowedTmdbPath('/../configuration/languages')).toBe(false);
    expect(isAllowedTmdbPath('/movie/12/credits')).toBe(false);
  });

  it('forwards only approved query parameters', () => {
    const params = new URLSearchParams('query=Alien&page=2&api_key=client-secret&append_to_response=credits,videos');
    const url = buildTmdbUrl('/search/multi', params, 'server-secret');
    expect(url.searchParams.get('query')).toBe('Alien');
    expect(url.searchParams.get('page')).toBe('2');
    expect(url.searchParams.get('append_to_response')).toBe('credits,videos');
    expect(url.searchParams.get('api_key')).toBe('server-secret');
  });
});
