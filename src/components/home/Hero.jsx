import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Info, Pause, Play, Star } from 'lucide-react';
import { backdropUrl, detailsHref, formatRating, posterUrl, releaseYear, typeLabel } from '@/lib/tmdb';

export default function Hero({ items = [] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || paused || hovered || focusWithin || items.length < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % items.length), 9000);
    return () => clearInterval(t);
  }, [items.length, reduce, paused, hovered, focusWithin]);

  const item = items[index];
  if (!item) return <div className="h-[72vh] min-h-[520px] animate-pulse bg-[#111111]" />;

  return (
    <section
      aria-label="Featured titles"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocusWithin(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocusWithin(false);
      }}
      className="relative h-[76vh] min-h-[540px] max-h-[860px] w-full overflow-hidden bg-black"
    >
      <AnimatePresence initial={false}>
        <motion.img
          key={item.id}
          src={backdropUrl(item.backdropPath, 'w1280') || posterUrl(item.posterPath, 'w780')}
          alt=""
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="absolute inset-0 h-full w-full object-cover object-[60%_20%]"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/45 to-black/10" />
      <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-[#090909] via-[#090909]/60 to-transparent" />

      <div className="container-teev relative flex h-full items-end pb-12 lg:pb-20">
        <AnimatePresence mode="wait">
          <motion.div key={item.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="max-w-xl">
            <p className="mb-4 inline-flex items-center gap-2 text-xs font-medium text-teev-lime">
              <span className="h-1.5 w-1.5 rounded-full bg-teev-lime" aria-hidden="true" /> Featured on TeeV
            </p>
            <p className="flex items-center gap-2 text-sm text-[#A1A1AA]">
              {typeLabel(item)} <span aria-hidden="true">·</span> {releaseYear(item)} <span aria-hidden="true">·</span>
              <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" /> {formatRating(item.voteAverage)}
            </p>
            <h1 className="mt-2 text-[2.6rem] font-extrabold leading-[0.95] tracking-[-0.035em] text-white sm:text-6xl lg:text-7xl">{item.title}</h1>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to={detailsHref(item, { play: '1' })} className="btn-primary"><Play className="h-4 w-4 fill-current" aria-hidden="true" /> Watch now</Link>
              <Link to={detailsHref(item)} className="btn-ghost"><Info className="h-4 w-4" aria-hidden="true" /> Details</Link>
            </div>
            <p className="mt-5 line-clamp-3 max-w-lg text-sm leading-relaxed text-[#D4D4D8] sm:text-base">{item.overview}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      {items.length > 1 && (
        <div className="absolute bottom-5 right-5 z-10 flex items-center gap-2 rounded-full border border-white/15 bg-black/55 px-3 py-2 backdrop-blur sm:bottom-8 sm:right-8">
          <div className="flex items-center gap-1.5" role="group" aria-label="Choose featured title">
            {items.map((featured, dotIndex) => (
              <button
                key={`${featured.mediaType}:${featured.id}`}
                type="button"
                aria-label={`Show featured title ${dotIndex + 1}: ${featured.title}`}
                aria-current={index === dotIndex ? 'true' : undefined}
                onClick={() => setIndex(dotIndex)}
                className={`h-2.5 rounded-full transition-all ${index === dotIndex ? 'w-6 bg-teev-lime' : 'w-2.5 bg-white/50 hover:bg-white'}`}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label={paused ? 'Resume featured titles' : 'Pause featured titles'}
            aria-pressed={paused}
            onClick={() => setPaused((value) => !value)}
            className="ml-1 rounded-full p-1.5 text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teev-lime"
          >
            {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      )}
    </section>
  );
}
