import React, { useEffect, useMemo, useRef } from 'react';
import useStore from '@/hooks/useStore';
import { AUTO_PROVIDER_ORDER, getProvider, parsePlayerMessage, TEEV_PLAYER_COLOR } from '@/lib/player';
import { continueStore, providerStore, sourceAdvisor } from '@/lib/storage';

export default function Player({ item, season = 1, episode = 1, startAt = 0, autoplay = true, onEnded }) {
  const providerId = useStore(() => providerStore.getForTitle(item.mediaType, item.id, AUTO_PROVIDER_ORDER), [item.mediaType, item.id]);
  const provider = getProvider(providerId, item.mediaType);
  const isTv = item.mediaType === 'tv';
  const positionKey = `${item.mediaType}:${item.id}:${season}:${episode}`;
  const position = useRef({ key: '', seconds: startAt });
  if (position.current.key !== positionKey) position.current = { key: positionKey, seconds: startAt };
  const positionSeconds = position.current.seconds;
  const onEndedRef = useRef(onEnded);
  onEndedRef.current = onEnded;
  const src = useMemo(
    () => provider.buildUrl({ type: item.mediaType, id: item.id, season, episode, startAt: positionSeconds, autoplay, color: TEEV_PLAYER_COLOR }),
    [provider.id, item.id, item.mediaType, season, episode, positionSeconds, autoplay]
  );
  const iframeRef = useRef(null);
  const state = useRef({ watched: startAt, duration: 0, lastSave: 0, ended: false, sourceReported: false });

  useEffect(() => {
    state.current = { watched: position.current.seconds, duration: ((isTv ? item.episodeRuntime : item.runtime) || 45) * 60, lastSave: 0, ended: false, sourceReported: false };
    const save = () => {
      if (state.current.ended) return;
      position.current.seconds = state.current.watched;
      continueStore.save({
        id: item.id, type: item.mediaType, title: item.title,
        season: isTv ? season : undefined, episode: isTv ? episode : undefined,
        watchedSeconds: Math.floor(state.current.watched), durationSeconds: Math.floor(state.current.duration),
        poster: item.posterPath, backdrop: item.backdropPath,
      });
    };
    const onMessage = (e) => {
      if (e.origin !== provider.origin || e.source !== iframeRef.current?.contentWindow) return;
      const m = parsePlayerMessage(e.data);
      if (!m) return;
      if (m.event === 'viduki:all-servers-failed') {
        sourceAdvisor.report(item.mediaType, item.id, provider.id, 'unavailable');
        const tier = Number(provider.id.match(/^viduki-(\d)$/)?.[1]);
        if (tier >= 1 && tier < 4 && providerStore.get() !== 'auto') providerStore.set(`viduki-${tier + 1}`);
        return;
      }
      if (/error|fail|unavailable/.test(m.event)) {
        sourceAdvisor.report(item.mediaType, item.id, provider.id, 'unavailable');
        return;
      }
      if (!state.current.sourceReported && (m.currentTime > 0 || /playing|play|timeupdate/.test(m.event))) {
        state.current.sourceReported = true;
        sourceAdvisor.report(item.mediaType, item.id, provider.id, 'works');
      }
      if (m.duration) state.current.duration = m.duration;
      if (m.currentTime != null) {
        state.current.watched = m.currentTime;
        position.current.seconds = m.currentTime;
      }
      if (/end|complete/.test(m.event)) {
        state.current.ended = true;
        continueStore.remove(item.mediaType, item.id);
        onEndedRef.current?.();
      } else if (/pause/.test(m.event)) {
        save();
      } else if (Date.now() - state.current.lastSave > 10000) {
        state.current.lastSave = Date.now();
        save();
      }
    };
    save();
    window.addEventListener('message', onMessage);
    window.addEventListener('beforeunload', save);
    return () => {
      save();
      window.removeEventListener('message', onMessage);
      window.removeEventListener('beforeunload', save);
    };
  }, [src, item.mediaType, item.id, item.title, item.episodeRuntime, item.runtime, item.posterPath, item.backdropPath, season, episode, provider.id, isTv]);

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black ring-1 ring-white/10">
      <iframe
        key={src}
        ref={iframeRef}
        src={src}
        title={`${item.title}${isTv ? ` season ${season} episode ${episode}` : ''} player`}
        sandbox={provider.sandbox}
        allow={provider.allow || 'autoplay; fullscreen; picture-in-picture; encrypted-media'}
        allowFullScreen
        referrerPolicy="origin"
        onLoad={() => {
          if (provider.id === 'vidrift' && position.current.seconds > 0) {
            iframeRef.current?.contentWindow?.postMessage(
              { type: 'vidrift:resume', currentTime: position.current.seconds },
              provider.origin
            );
          }
        }}
        onError={() => sourceAdvisor.report(item.mediaType, item.id, provider.id, 'unavailable')}
        className="absolute inset-0 h-full w-full"
      />
    </div>
  );
}
