// Playback provider configuration. Add another provider here and switch via the Source switcher.
export const TEEV_PLAYER_COLOR = '#E7FF4F';
const DEFAULT_PLAYER_SANDBOX = 'allow-scripts allow-same-origin allow-forms allow-presentation';

const createVidukiProvider = (tier) => ({
  id: `viduki-${tier}`,
  name: `Viduki ${tier}`,
  origin: 'https://www.viduki.net',
  supports: ['movie', 'tv'],
  buildUrl({ type, id, season = 1, episode = 1, color }) {
    const path = type === 'tv'
      ? `/${tier}/tv/${id}/${season}/${episode}`
      : `/${tier}/movie/${id}`;
    const params = new URLSearchParams();
    if (color) params.set('color', color.replace('#', ''));
    const query = params.toString();
    return `${this.origin}${path}${query ? `?${query}` : ''}`;
  },
});

export const PLAYER_PROVIDERS = {
  peachify: {
    id: 'peachify',
    name: 'Peachify',
    origin: 'https://peachify.top',
    originMatch: 'peachify',
    // Keeps this cross-origin player from opening popups or navigating TeeV away.
    sandbox: 'allow-scripts allow-same-origin allow-forms allow-presentation',
    supports: ['movie', 'tv'],
    buildUrl({ type, id, season = 1, episode = 1, startAt = 0, autoplay = true, color }) {
      const path = type === 'tv' ? `/embed/tv/${id}/${season}/${episode}` : `/embed/movie/${id}`;
      const params = new URLSearchParams();
      if (autoplay) params.set('autoplay', 'true');
      if (startAt > 0) params.set('progress', String(Math.floor(startAt)));
      if (color) params.set('color', color.replace('#', ''));
      const qs = params.toString();
      return `${this.origin}${path}${qs ? `?${qs}` : ''}`;
    },
  },
  vidnest: {
    id: 'vidnest',
    name: 'VidNest',
    origin: 'https://vidnest.pro',
    originMatch: 'vidnest',
    sandbox: 'allow-scripts allow-same-origin allow-forms allow-presentation',
    supports: ['movie', 'tv'],
    buildUrl({ type, id, season = 1, episode = 1, startAt = 0, autoplay = true }) {
      const path = type === 'tv' ? `/tv/${id}/${season}/${episode}` : `/movie/${id}`;
      const params = new URLSearchParams();
      if (autoplay) params.set('autoplay', '1');
      if (startAt > 0) params.set('t', String(Math.floor(startAt)));
      if (type === 'tv') params.set('episodes', '1');
      const qs = params.toString();
      return `${this.origin}${path}${qs ? `?${qs}` : ''}`;
    },
  },
  'vidnest-fun': {
    id: 'vidnest-fun',
    name: 'VidNest (Fun)',
    origin: 'https://vidnest.fun',
    sandbox: null,
    supports: ['movie', 'tv'],
    buildUrl({ type, id, season = 1, episode = 1, startAt = 0, autoplay = true }) {
      const path = type === 'tv' ? `/tv/${id}/${season}/${episode}` : `/movie/${id}`;
      const params = new URLSearchParams();
      if (autoplay) params.set('autoplay', '1');
      if (startAt > 0) params.set('startAt', String(Math.floor(startAt)));
      if (type === 'tv') params.set('episodes', '1');
      const query = params.toString();
      return `${this.origin}${path}${query ? `?${query}` : ''}`;
    },
  },
  vidy: {
    id: 'vidy',
    name: 'Vidy',
    origin: 'https://www.vidy.st',
    allow: 'encrypted-media; autoplay *; fullscreen *; picture-in-picture',
    supports: ['movie', 'tv'],
    buildUrl({ type, id, season = 1, episode = 1, startAt = 0, autoplay = true, color }) {
      const path = type === 'tv' ? `/tv/${id}/${season}/${episode}` : `/movie/${id}`;
      const params = new URLSearchParams();
      params.set('color', (color || TEEV_PLAYER_COLOR).replace('#', ''));
      if (startAt > 0) params.set('progress', String(Math.floor(startAt)));
      if (autoplay) params.set('autoplay', 'true');
      return `${this.origin}${path}?${params.toString()}`;
    },
  },
  vidspark: {
    id: 'vidspark',
    name: 'VidSpark',
    origin: 'https://www.vidspark.to',
    supports: ['movie', 'tv'],
    buildUrl({ type, id, season = 1, episode = 1, startAt = 0, color }) {
      const path = type === 'tv' ? `/tv/${id}/${season}/${episode}` : `/movie/${id}`;
      const params = new URLSearchParams();
      if (startAt > 0) params.set('t', String(Math.floor(startAt)));
      if (color) params.set('theme', color.replace('#', ''));
      const query = params.toString();
      return `${this.origin}${path}${query ? `?${query}` : ''}`;
    },
  },
  'viduki-1': createVidukiProvider(1),
  'viduki-2': createVidukiProvider(2),
  'viduki-3': createVidukiProvider(3),
  'viduki-4': createVidukiProvider(4),
  vidsrc: {
    id: 'vidsrc',
    name: 'VidSrc',
    origin: 'https://vsembed.ru',
    supports: ['movie', 'tv'],
    buildUrl({ type, id, season = 1, episode = 1, startAt = 0, autoplay = true }) {
      const path = type === 'tv'
        ? `/embed/tv/${id}/${season}/${episode}`
        : `/embed/movie/${id}`;
      const params = new URLSearchParams();
      if (autoplay) params.set('autoplay', '1');
      if (startAt > 0) params.set('startAt', String(Math.floor(startAt)));
      return `${this.origin}${path}?${params.toString()}`;
    },
  },
  vidup: {
    id: 'vidup',
    name: 'VidUP',
    origin: 'https://vidup.to',
    supports: ['movie'],
    buildUrl({ id }) { return `${this.origin}/movie/${id}`; },
  },
  vidfast: {
    id: 'vidfast',
    name: 'VidFast',
    origin: 'https://vidfast.vc',
    supports: ['movie', 'tv'],
    buildUrl({ type, id, season = 1, episode = 1, startAt = 0, autoplay = true, color }) {
      const path = type === 'tv' ? `/tv/${id}/${season}/${episode}` : `/movie/${id}`;
      const params = new URLSearchParams();
      if (autoplay) params.set('autoPlay', 'true');
      if (startAt > 0) params.set('startAt', String(Math.floor(startAt)));
      if (color) params.set('theme', color.replace('#', ''));
      const query = params.toString();
      return `${this.origin}${path}${query ? `?${query}` : ''}`;
    },
  },
  vidrock: {
    id: 'vidrock',
    name: 'VidRock',
    origin: 'https://vidrock.to',
    supports: ['movie', 'tv'],
    buildUrl({ type, id, season = 1, episode = 1 }) {
      const path = type === 'tv' ? `/tv/${id}/${season}/${episode}` : `/movie/${id}`;
      return `${this.origin}${path}`;
    },
  },
  vidrift: {
    id: 'vidrift',
    name: 'VidRift',
    origin: 'https://embed.vidrift.net',
    sandbox: null,
    supports: ['movie', 'tv'],
    buildUrl({ type, id, season = 1, episode = 1, autoplay = true, color }) {
      const path = type === 'tv'
        ? `/embed/tv/${id}/${season}/${episode}`
        : `/embed/movie/${id}`;
      const params = new URLSearchParams();
      if (!autoplay) params.set('autoplay', '0');
      if (color) params.set('brandColor', color.replace('#', ''));
      const query = params.toString();
      return `${this.origin}${path}${query ? `?${query}` : ''}`;
    },
  },
  vidcore: {
    id: 'vidcore',
    name: 'VidCore',
    origin: 'https://vidcore.io',
    originMatch: 'vidcore',
    supports: ['movie', 'tv'],
    buildUrl({ type, id, season = 1, episode = 1, startAt = 0, autoplay = true, color }) {
      const path = type === 'tv' ? `/tv/${id}/${season}/${episode}` : `/movie/${id}`;
      const params = new URLSearchParams();
      if (autoplay) params.set('autoPlay', 'true');
      if (startAt > 0) params.set('startAt', String(Math.floor(startAt)));
      if (color) params.set('theme', color.replace('#', ''));
      const qs = params.toString();
      return `${this.origin}${path}${qs ? `?${qs}` : ''}`;
    },
  },
  embos: {
    id: 'embos',
    name: 'Embos',
    origin: 'https://embos.top',
    originMatch: 'embos',
    supports: ['movie', 'tv'],
    buildUrl({ type, id, season = 1, episode = 1, startAt = 0, autoplay = true }) {
      const path = type === 'tv' ? '/tv/' : '/movie/';
      const params = new URLSearchParams();
      params.set('mid', String(id));
      if (type === 'tv') { params.set('s', String(season)); params.set('e', String(episode)); }
      if (autoplay) params.set('autoPlay', 'true');
      if (startAt > 0) params.set('startAt', String(Math.floor(startAt)));
      return `${this.origin}${path}?${params.toString()}`;
    },
  },
  vidlink: {
    id: 'vidlink',
    name: 'VidLink',
    origin: 'https://vidlink.pro',
    originMatch: 'vidlink',
    supports: ['movie', 'tv'],
    buildUrl({ type, id, season = 1, episode = 1, startAt = 0, autoplay = true, color }) {
      const path = type === 'tv' ? `/tv/${id}/${season}/${episode}` : `/movie/${id}`;
      const params = new URLSearchParams();
      params.set('primaryColor', (color || TEEV_PLAYER_COLOR).replace('#', ''));
      params.set('secondaryColor', '8a9a2e');
      params.set('icons', 'vid');
      params.set('title', 'false');
      params.set('poster', 'false');
      params.set('autoplay', autoplay ? 'true' : 'false');
      if (type === 'tv') params.set('nextbutton', 'true');
      if (startAt > 0) params.set('startAt', String(Math.floor(startAt)));
      return `${this.origin}${path}?${params.toString()}`;
    },
  },
};

export const PROVIDER_GROUPS = [
  { id: 'original', label: 'Source 1 · Original', providers: ['peachify', 'vidnest', 'vidrift', 'vidcore', 'embos', 'vidlink'] },
  { id: 'added', label: 'Source 2 · Added', providers: ['vidnest-fun', 'vidy', 'vidspark', 'viduki-1', 'viduki-2', 'viduki-3', 'viduki-4', 'vidsrc', 'vidup', 'vidfast', 'vidrock'] },
];
export const PROVIDER_ORDER = PROVIDER_GROUPS.flatMap((group) => group.providers);
// Peachify is kept as a manual original source, but Auto skips it because it
// was reported as unusable. The remaining original sources come before the new ones.
export const AUTO_PROVIDER_ORDER = PROVIDER_ORDER.filter((id) => id !== 'peachify');
export const DEFAULT_PROVIDER = 'vidnest';
export const getProvider = (id, type = null) => {
  const provider = PLAYER_PROVIDERS[id] || PLAYER_PROVIDERS[DEFAULT_PROVIDER];
  const supported = type && !provider.supports.includes(type) ? PLAYER_PROVIDERS[DEFAULT_PROVIDER] : provider;
  return supported.sandbox === null || supported.sandbox
    ? supported
    : { ...supported, sandbox: DEFAULT_PLAYER_SANDBOX };
};

// Normalizes player postMessage payloads across providers:
// - VidNest / VidCore PLAYER_EVENT wrapper: { type: 'PLAYER_EVENT', data: { event, currentTime, duration } }
// - VidCore direct event: { type: 'timeupdate', data: { currentTime, duration, percent } }
// - Generic flat: { event, currentTime, duration }
export function parsePlayerMessage(raw) {
  let d = raw;
  if (typeof d === 'string') {
    try { d = JSON.parse(d); } catch { return null; }
  }
  if (!d || typeof d !== 'object') return null;
  if (d.type === 'PLAYER_EVENT' && d.data) d = d.data;
  if (d.data && (d.data.currentTime != null || d.data.duration != null) && d.currentTime == null) {
    d = { event: d.type, ...d.data };
  }
  const time = Number(d.currentTime ?? d.time ?? d.position);
  const duration = Number(d.duration);
  return {
    event: String(d.event || d.type || '').toLowerCase(),
    currentTime: Number.isFinite(time) ? time : null,
    duration: Number.isFinite(duration) && duration > 0 ? duration : null,
  };
}
